import { execFile } from "child_process";
import { promisify } from "util";
import { mkdtemp, unlink, copyFile } from "fs/promises";
import { tmpdir } from "os";
import { join, dirname } from "path";
import { existsSync } from "fs";
import { logger } from "../../lib/logger.js";
import { updateJob } from "./jobs.js";
import { synthesizeEdgeTTS, EDGE_TTS_VOICES } from "./edge-tts.js";
import { hasCookies, getCookiesPath, hasYtCookies, getYtCookiesPath } from "./cookies.js";
import { translateWithGemini } from "./gemini.js";

const execFileAsync = promisify(execFile);

const workspaceRoot = "/home/runner/workspace";
const venvBinPath = join(workspaceRoot, ".venv", "bin");
const pythonLibsPath = join(workspaceRoot, ".pythonlibs", "bin");
const pythonBin = join(pythonLibsPath, "python3");
// Node.js binary path for yt-dlp's --js-runtimes (n-challenge solver)
export const nodeBinPath = process.execPath;
for (const p of [venvBinPath, pythonLibsPath, dirname(process.execPath)]) {
  if (!process.env.PATH?.includes(p)) {
    process.env.PATH = `${p}:${process.env.PATH || ""}`;
  }
}

// Seconds of audio downloaded per segment (1s overlap with next)
const SEGMENT_DURATION = 60;

// Video advances this many seconds before switching segments (1s overlap)
const SEGMENT_STRIDE = 59;

// ── Smart Speed Constants ──────────────────────────────────────────────────
// Two-pass TTS strategy: first synthesize at 1.0× to measure natural duration,
// then re-synthesize using edge_tts native rate (cleaner than ffmpeg atempo),
// finally apply tiny atempo correction for any remaining difference.
const MIN_ATEMPO = 1.0; // no slowing below natural rate (Arabic is never shorter than source)
const MAX_ATEMPO = 1.7; // cap TTS speed; above 1.7× speech becomes unclear even with two-pass

const audioJobMap = new Map<string, string>();
const lastTranslationByUrl = new Map<string, string>();

export function getAudioPath(jobId: string): string | undefined {
  return audioJobMap.get(jobId);
}

export { EDGE_TTS_VOICES as TTS_VOICES };

export type TranslationEngine = "openai" | "google" | "pollinations";

interface ProcessOptions {
  jobId: string;
  videoUrl: string;
  startTime: number;
  voice: string;
  translationEngine?: TranslationEngine;
  forceAudioExtraction?: boolean;
}

async function getAudioDuration(filePath: string): Promise<number> {
  try {
    const { stdout } = await execFileAsync("ffprobe", [
      "-v", "quiet",
      "-show_entries", "format=duration",
      "-of", "csv=p=0",
      filePath,
    ]);
    const dur = parseFloat(stdout.trim());
    return isNaN(dur) ? SEGMENT_DURATION : dur;
  } catch {
    return SEGMENT_DURATION;
  }
}

/**
 * Build a chained atempo filter string for ffmpeg.
 * Single atempo filter supports 0.5–2.0.
 * For speeds > 2.0 we chain two filters.
 */
function buildAtempoChain(speed: number): string {
  if (speed <= 2.0) {
    return `atempo=${speed.toFixed(4)}`;
  } else if (speed <= 4.0) {
    const second = speed / 2.0;
    return `atempo=2.0,atempo=${second.toFixed(4)}`;
  } else {
    const third = speed / 4.0;
    return `atempo=2.0,atempo=2.0,atempo=${third.toFixed(4)}`;
  }
}

async function applyAtempo(inputPath: string, outputPath: string, speed: number): Promise<void> {
  const filterChain = buildAtempoChain(speed);
  await execFileAsync("ffmpeg", [
    "-i", inputPath,
    "-filter:a", filterChain,
    "-ar", "22050",
    "-q:a", "2",
    "-y",
    outputPath,
  ], { timeout: 60_000 });
}

function cleanYouTubeUrl(url: string): string {
  try {
    const u = new URL(url);
    if (u.hostname === "youtu.be") {
      return `https://youtu.be${u.pathname}`;
    }
    const newParams = new URLSearchParams();
    if (u.searchParams.has("v")) newParams.set("v", u.searchParams.get("v")!);
    u.search = newParams.toString();
    return u.toString();
  } catch {
    return url;
  }
}

// ── Step 1: Download audio segment via yt-dlp ─────────────────────────────
async function downloadAudioSegment(
  videoUrl: string,
  startTime: number,
  outputPath: string,
  cookiesArgs: string[]
): Promise<void> {
  const safeUrl = cleanYouTubeUrl(videoUrl);
  const endTime = startTime + SEGMENT_DURATION;

  // Format time as HH:MM:SS for --download-sections
  const fmtTime = (s: number) => {
    const h = Math.floor(s / 3600).toString().padStart(2, "0");
    const m = Math.floor((s % 3600) / 60).toString().padStart(2, "0");
    const sec = Math.floor(s % 60).toString().padStart(2, "0");
    return `${h}:${m}:${sec}`;
  };

  // Use Node.js for n-challenge solving (required by yt-dlp 2026+)
  const jsRuntimesArgs = ["--js-runtimes", `node:${nodeBinPath}`];
  // EJS remote solver — required for PO token generation in 2026+
  const remoteComponentsArgs = ["--remote-components", "ejs:github"];

  // Direct download: yt-dlp handles everything including n-challenge
  async function tryDownload(client: string, withCookies: boolean): Promise<void> {
    await execFileAsync("yt-dlp", [
      "-f", "bestaudio/best",
      "-x",
      "--audio-format", "mp3",
      "--audio-quality", "5",
      "--download-sections", `*${fmtTime(startTime)}-${fmtTime(endTime)}`,
      "--force-keyframes-at-cuts",
      "--no-playlist",
      "--extractor-args", `youtube:player_client=${client}`,
      "--no-check-certificates",
      "--no-warnings",
      ...jsRuntimesArgs,
      ...remoteComponentsArgs,
      ...(withCookies ? cookiesArgs : []),
      "-o", outputPath,
      safeUrl,
    ], { timeout: 180_000 });
  }

  let lastErr: Error | null = null;
  // web with cookies: primary (n-challenge solved via Node.js)
  // ios without cookies: fallback (no n-challenge needed, no cookie support)
  // mweb/web without cookies: last resort
  const attempts: Array<{ client: string; withCookies: boolean }> = [
    { client: "web", withCookies: cookiesArgs.length > 0 },
    { client: "ios", withCookies: false },
    { client: "mweb", withCookies: cookiesArgs.length > 0 },
    { client: "web", withCookies: false },
  ];
  for (const { client, withCookies } of attempts) {
    try {
      await tryDownload(client, withCookies);
      if (existsSync(outputPath)) return;
    } catch (e: any) {
      lastErr = e;
      logger.warn({ client, withCookies, err: String(e?.message || e).slice(0, 200) }, "yt-dlp client failed, trying next");
    }
  }

  const msg = lastErr?.message || "خطأ غير معروف";
  if (msg.includes("Sign in") || msg.includes("bot") || msg.includes("confirm your age")) {
    throw new Error("يوتيوب يطلب تسجيل الدخول. يرجى إضافة كوكيز يوتيوب.");
  }
  throw new Error(`فشل تنزيل الصوت: ${msg.slice(0, 300)}`);
}

// ── Step 2: Transcribe audio with Whisper (base model) ────────────────────
const TRANSCRIBE_SCRIPT = join(process.cwd(), "transcribe.py");

interface TranscribeResult {
  text: string;
  speechDuration: number; // seconds of actual detected speech (last segment end time)
}

async function transcribeWithWhisper(audioPath: string): Promise<TranscribeResult> {
  const { stdout, stderr } = await execFileAsync(
    pythonBin,
    [TRANSCRIBE_SCRIPT, audioPath],
    { timeout: 180_000, maxBuffer: 10 * 1024 * 1024 }
  );
  if (stderr) logger.warn({ stderr: stderr.slice(0, 300) }, "Transcribe stderr");
  const result = JSON.parse(stdout.trim()) as { text?: string; speechDuration?: number; error?: string };
  if (result.error) throw new Error(`فشل التعرف على الكلام: ${result.error}`);
  if (!result.text) throw new Error("نتيجة فارغة من التعرف على الكلام");
  return {
    text: result.text,
    speechDuration: result.speechDuration ?? SEGMENT_STRIDE,
  };
}

export async function processVideoSegment(options: ProcessOptions): Promise<void> {
  const { jobId, videoUrl, startTime, voice } = options;

  let audioInputPath = "";
  let naturalPath = "";
  let pass2Path = "";
  let audioOutputPath = "";

  try {
    const ytCookiesAvailable = await hasYtCookies();
    const geminiCookiesAvailable = await hasCookies();
    const cookiesPath = ytCookiesAvailable ? getYtCookiesPath() : geminiCookiesAvailable ? getCookiesPath() : null;
    const cookiesArgs = cookiesPath ? ["--cookies", cookiesPath] : [];
    const safeUrl = cleanYouTubeUrl(videoUrl);

    const tmpDir = await mkdtemp(join(tmpdir(), "vt-"));
    audioInputPath  = join(tmpDir, `${jobId}-input.mp3`);
    naturalPath     = join(tmpDir, `${jobId}-natural.mp3`);
    audioOutputPath = join(tmpDir, `${jobId}-output.mp3`);

    logger.info({ jobId, startTime }, "Starting video processing");

    // ── Step 1: Download audio via yt-dlp (primary) ───────────────────────
    updateJob(jobId, { status: "processing", progress: "⬇️ تنزيل الصوت من يوتيوب..." });

    let transcript = "";
    let audioDownloaded = false;

    try {
      await downloadAudioSegment(safeUrl, startTime, audioInputPath, cookiesArgs);
      audioDownloaded = existsSync(audioInputPath);
    } catch (e: any) {
      logger.warn({ jobId, err: e?.message }, "yt-dlp audio download failed — will use Gemini transcript");
    }

    // ── Step 2: Transcribe with Whisper (base model) ───────────────────────
    let speechDuration = SEGMENT_STRIDE; // fallback: full segment width
    if (audioDownloaded) {
      updateJob(jobId, { progress: "🎙️ تحويل الصوت إلى نص (Whisper base)..." });
      logger.info({ jobId }, "Transcribing audio with Whisper base model");
      const whisperResult = await transcribeWithWhisper(audioInputPath);
      transcript = whisperResult.text;
      // Use actual speech duration — but never less than 1s or more than SEGMENT_STRIDE
      speechDuration = Math.min(Math.max(whisperResult.speechDuration, 1.0), SEGMENT_STRIDE);
      logger.info({ jobId, chars: transcript.length, speechDuration: speechDuration.toFixed(2), method: "whisper" }, "Transcript ready");
    }

    if (!audioDownloaded) {
      throw new Error("فشل تنزيل الصوت من يوتيوب. تأكد من الرابط وصلاحية كوكيز يوتيوب.");
    }

    if (!transcript || transcript.trim().length < 3) {
      throw new Error("لم يتم اكتشاف كلام في هذا المقطع (Whisper)");
    }

    // ── Step 3: Translate to Arabic via Gemini ─────────────────────────────
    updateJob(jobId, { transcript, progress: "🌍 ترجمة إلى العربية عبر Gemini..." });
    logger.info({ jobId, transcript: transcript.slice(0, 100) }, "Translating");

    const prevTranslation = lastTranslationByUrl.get(safeUrl) ?? "";
    const { translation, cleanText } = await translateWithGemini(transcript, prevTranslation, safeUrl, startTime, speechDuration);
    lastTranslationByUrl.set(safeUrl, cleanText.slice(-300));

    if (!cleanText.trim()) throw new Error("فشلت الترجمة: نتيجة فارغة");

    // ── Step 4: TTS Pass 1 — synthesize at natural rate to measure duration ─
    updateJob(jobId, { translation, progress: "🔊 توليد الصوت العربي (TTS)..." });
    logger.info({ jobId }, "Generating TTS pass 1 (natural rate)");

    // Convert English digits to Arabic-Indic for better multilingual TTS rendering
    const ttsText = cleanText.replace(/[0-9]/g, d => "٠١٢٣٤٥٦٧٨٩"[parseInt(d)]);

    await synthesizeEdgeTTS(ttsText, voice, 1.0, naturalPath);

    if (!existsSync(naturalPath)) {
      throw new Error("فشل توليد الصوت");
    }

    // ── Step 5: Smart speed calculation ───────────────────────────────────
    //
    // Two-pass strategy:
    //   Pass 1: TTS at 1.0× → measure naturalDuration
    //   Compute requiredSpeed = naturalDuration / speechDuration
    //   Clamp to [MIN_ATEMPO=1.0, MAX_ATEMPO=1.7]
    //   Pass 2 (if speed needed): Re-synthesize via TTS native rate — cleaner than atempo alone
    //   Tiny atempo correction: only for small remaining difference after pass 2
    //
    const naturalDuration = await getAudioDuration(naturalPath);
    const requiredSpeed   = naturalDuration / speechDuration;
    const ttsSpeed        = Math.min(Math.max(requiredSpeed, MIN_ATEMPO), MAX_ATEMPO);

    logger.info(
      {
        jobId,
        speechDuration: speechDuration.toFixed(2),
        naturalDuration: naturalDuration.toFixed(2),
        requiredSpeed: requiredSpeed.toFixed(3),
        ttsSpeed: ttsSpeed.toFixed(3),
      },
      "Smart speed calculated (two-pass)"
    );

    updateJob(jobId, { progress: "⚙️ ضبط سرعة الصوت الذكية..." });

    // ── Step 6: Two-pass speed adjustment ────────────────────────────────
    if (Math.abs(ttsSpeed - 1.0) > 0.02) {
      // Pass 2: re-synthesize using TTS engine's native rate (prosody SSML) — sounds cleaner
      const tmpDir2 = await mkdtemp(join(tmpdir(), "vt2-"));
      pass2Path = join(tmpDir2, `${jobId}-pass2.mp3`);
      logger.info({ jobId, ttsSpeed: ttsSpeed.toFixed(3) }, "TTS pass 2 (native rate)");
      await synthesizeEdgeTTS(ttsText, voice, ttsSpeed, pass2Path);

      const pass2Duration = await getAudioDuration(pass2Path);
      // Small remaining correction: pass2 duration vs target (should be <5% off)
      const remainingAtempo = Math.min(Math.max(pass2Duration / speechDuration, 0.5), 2.0);

      logger.info(
        { jobId, pass2Duration: pass2Duration.toFixed(2), remainingAtempo: remainingAtempo.toFixed(3) },
        "TTS pass 2 measured"
      );

      if (Math.abs(remainingAtempo - 1.0) > 0.02) {
        await applyAtempo(pass2Path, audioOutputPath, remainingAtempo);
      } else {
        await copyFile(pass2Path, audioOutputPath);
      }
    } else {
      await copyFile(naturalPath, audioOutputPath);
    }

    if (!existsSync(audioOutputPath)) {
      throw new Error("فشل معالجة الصوت");
    }

    // Measure ACTUAL output file duration (not calculated) — ffmpeg atempo may vary slightly
    const actualOutputDuration = await getAudioDuration(audioOutputPath);
    // videoSlowdown from real duration: frontend uses audio.duration directly, but
    // this accurate value is used for display and server-side consistency.
    const actualVideoSlowdown = speechDuration / actualOutputDuration;

    logger.info(
      { jobId, actualOutputDuration: actualOutputDuration.toFixed(2), actualVideoSlowdown: actualVideoSlowdown.toFixed(3) },
      "Actual output audio measured"
    );

    audioJobMap.set(jobId, audioOutputPath);
    updateJob(jobId, {
      status: "completed",
      progress: "✅ اكتمل! جاهز للتشغيل",
      suggestedRate: ttsSpeed,
      videoSlowdown: actualVideoSlowdown,
      speechDuration,
    });
    logger.info({ jobId, ttsSpeed: ttsSpeed.toFixed(3) }, "Processing complete");

  } catch (err: any) {
    const msg = err?.message || "خطأ غير معروف";
    logger.error({ jobId, err: msg }, "Processing failed");
    updateJob(jobId, {
      status: "failed",
      progress: `❌ خطأ: ${msg}`,
      error: msg,
    });
  } finally {
    for (const p of [audioInputPath, naturalPath, pass2Path]) {
      try { if (p && existsSync(p)) await unlink(p); } catch { /* ignore */ }
    }
  }
}

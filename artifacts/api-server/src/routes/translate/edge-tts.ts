import { execFile, ChildProcess } from "child_process";
import { promisify } from "util";
import { join } from "path";
import { existsSync } from "fs";
import { writeFile } from "fs/promises";
import { logger } from "../../lib/logger.js";

const execFileAsync = promisify(execFile);

const PYTHON = "/home/runner/workspace/.pythonlibs/bin/python3";
const TTS_SERVER_SCRIPT = join(process.cwd(), "tts_server.py");
const TTS_PORT = 19998;
const TTS_BASE = `http://127.0.0.1:${TTS_PORT}`;

let _serverProc: ChildProcess | null = null;
let _serverReady = false;
let _startPromise: Promise<void> | null = null;

async function waitReady(ms = 30_000): Promise<void> {
  const deadline = Date.now() + ms;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(`${TTS_BASE}/health`, { signal: AbortSignal.timeout(2000) });
      if (res.ok) { _serverReady = true; return; }
    } catch { /* not ready yet */ }
    await new Promise(r => setTimeout(r, 500));
  }
  throw new Error("TTS server failed to start in time");
}

function startServer(): Promise<void> {
  if (_startPromise) return _startPromise;
  _startPromise = (async () => {
    if (_serverReady) return;
    logger.info("Starting persistent TTS server...");
    _serverProc = execFile(PYTHON, [TTS_SERVER_SCRIPT], {
      env: { ...process.env, TTS_SERVER_PORT: String(TTS_PORT) },
    });
    _serverProc.stdout?.on("data", d => logger.info({ src: "tts_server" }, d.toString().trim()));
    _serverProc.stderr?.on("data", d => logger.warn({ src: "tts_server" }, d.toString().trim()));
    _serverProc.on("exit", () => {
      logger.warn("TTS server exited — will restart on next request");
      _serverReady = false; _serverProc = null; _startPromise = null;
    });
    await waitReady();
    logger.info("TTS server ready ✅");
  })();
  return _startPromise;
}

/**
 * Synthesize text using Microsoft Edge TTS (persistent Python server).
 */
export async function synthesizeEdgeTTS(
  text: string,
  voice: string,
  speed: number,
  outputPath: string
): Promise<void> {
  return synthesizeEdgeTTSVoice(text, voice, speed, outputPath);
}

/**
 * Synthesize text using the persistent Edge TTS server (edge_tts Python module).
 * Falls back to CLI subprocess if server fails.
 */
async function synthesizeEdgeTTSVoice(
  text: string,
  voice: string,
  speed: number,
  outputPath: string
): Promise<void> {
  const ratePercent = Math.round((speed - 1.0) * 100);
  const rateStr = ratePercent >= 0 ? `+${ratePercent}%` : `${ratePercent}%`;

  // Try persistent server first
  try {
    if (!_serverReady) await startServer();

    const res = await fetch(`${TTS_BASE}/synthesize`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, voice, rate: rateStr }),
      signal: AbortSignal.timeout(90_000),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: `HTTP ${res.status}` })) as { error?: string };
      throw new Error(err.error || `TTS server: ${res.status}`);
    }

    const audioBuffer = await res.arrayBuffer();
    await writeFile(outputPath, Buffer.from(audioBuffer));
    return;
  } catch (e: any) {
    logger.warn({ err: e?.message }, "TTS server failed, falling back to CLI");
    _serverReady = false; _serverProc = null; _startPromise = null;
  }

  // Fallback: CLI subprocess
  const bin = getCLIBin();
  await execFileAsync(bin, [
    "--voice", voice,
    "--rate", rateStr,
    "--text", text,
    "--write-media", outputPath,
  ], { timeout: 90_000, maxBuffer: 50 * 1024 * 1024 });
}

function getCLIBin(): string {
  const candidates = [
    "/home/runner/workspace/.pythonlibs/bin/edge-tts",
    join(process.cwd(), ".pythonlibs", "bin", "edge-tts"),
    join(process.cwd(), ".venv", "bin", "edge-tts"),
    "/home/runner/workspace/.venv/bin/edge-tts",
    "edge-tts",
  ];
  for (const c of candidates) {
    if (existsSync(c)) return c;
  }
  return "/home/runner/workspace/.pythonlibs/bin/edge-tts";
}

export const EDGE_TTS_VOICES = [
  // ── أصوات عربية أصلية ─────────────────────────────────────────────────────
  { id: "ar-SA-HamedNeural",   name: "🇸🇦 حامد - السعودية",     lang: "ar-SA", category: "arabic" },
  { id: "ar-SA-ZariyahNeural", name: "🇸🇦 ذرية - السعودية",     lang: "ar-SA", category: "arabic" },
  { id: "ar-EG-ShakirNeural",  name: "🇪🇬 شاكر - مصر",          lang: "ar-EG", category: "arabic" },
  { id: "ar-EG-SalmaNeural",   name: "🇪🇬 سلمى - مصر",          lang: "ar-EG", category: "arabic" },
  { id: "ar-IQ-BasselNeural",  name: "🇮🇶 باسل - العراق",       lang: "ar-IQ", category: "arabic" },
  { id: "ar-IQ-RanaNeural",    name: "🇮🇶 رنا - العراق",        lang: "ar-IQ", category: "arabic" },
  { id: "ar-KW-FahedNeural",   name: "🇰🇼 فهد - الكويت",        lang: "ar-KW", category: "arabic" },
  { id: "ar-KW-NouraNeural",   name: "🇰🇼 نورا - الكويت",       lang: "ar-KW", category: "arabic" },
  { id: "ar-AE-HamdanNeural",  name: "🇦🇪 حمدان - الإمارات",   lang: "ar-AE", category: "arabic" },
  { id: "ar-AE-FatimaNeural",  name: "🇦🇪 فاطمة - الإمارات",   lang: "ar-AE", category: "arabic" },
  // ── أصوات متعددة اللغات (تتكلم عربي) ────────────────────────────────────
  { id: "en-US-AvaMultilingualNeural",         name: "🌍 Ava - متعدد اللغات",       lang: "en-US", category: "multilingual" },
  { id: "en-US-AndrewMultilingualNeural",      name: "🌍 Andrew - متعدد اللغات",    lang: "en-US", category: "multilingual" },
  { id: "en-US-EmmaMultilingualNeural",        name: "🌍 Emma - متعدد اللغات",      lang: "en-US", category: "multilingual" },
  { id: "en-US-BrianMultilingualNeural",       name: "🌍 Brian - متعدد اللغات",     lang: "en-US", category: "multilingual" },
  { id: "en-US-JennyMultilingualNeural",       name: "🌍 Jenny - متعدد اللغات",     lang: "en-US", category: "multilingual" },
  { id: "en-US-RyanMultilingualNeural",        name: "🌍 Ryan - متعدد اللغات",      lang: "en-US", category: "multilingual" },
  { id: "en-US-AdamMultilingualNeural",        name: "🌍 Adam - متعدد اللغات",      lang: "en-US", category: "multilingual" },
  { id: "en-US-AmandaMultilingualNeural",      name: "🌍 Amanda - متعدد اللغات",    lang: "en-US", category: "multilingual" },
  { id: "en-US-BrandonMultilingualNeural",     name: "🌍 Brandon - متعدد اللغات",   lang: "en-US", category: "multilingual" },
  { id: "en-US-ChristopherMultilingualNeural", name: "🌍 Christopher - متعدد اللغات", lang: "en-US", category: "multilingual" },
  { id: "en-US-CoraMultilingualNeural",        name: "🌍 Cora - متعدد اللغات",      lang: "en-US", category: "multilingual" },
  { id: "en-US-DavisMultilingualNeural",       name: "🌍 Davis - متعدد اللغات",     lang: "en-US", category: "multilingual" },
  { id: "en-US-DerekMultilingualNeural",       name: "🌍 Derek - متعدد اللغات",     lang: "en-US", category: "multilingual" },
  { id: "en-US-DustinMultilingualNeural",      name: "🌍 Dustin - متعدد اللغات",    lang: "en-US", category: "multilingual" },
  { id: "en-US-EvelynMultilingualNeural",      name: "🌍 Evelyn - متعدد اللغات",    lang: "en-US", category: "multilingual" },
  { id: "en-US-LewisMultilingualNeural",       name: "🌍 Lewis - متعدد اللغات",     lang: "en-US", category: "multilingual" },
  { id: "en-US-LolaMultilingualNeural",        name: "🌍 Lola - متعدد اللغات",      lang: "en-US", category: "multilingual" },
  { id: "en-US-NancyMultilingualNeural",       name: "🌍 Nancy - متعدد اللغات",     lang: "en-US", category: "multilingual" },
  { id: "en-US-PhoebeMultilingualNeural",      name: "🌍 Phoebe - متعدد اللغات",    lang: "en-US", category: "multilingual" },
  { id: "en-US-SamuelMultilingualNeural",      name: "🌍 Samuel - متعدد اللغات",    lang: "en-US", category: "multilingual" },
  { id: "en-US-SteffanMultilingualNeural",     name: "🌍 Steffan - متعدد اللغات",   lang: "en-US", category: "multilingual" },
  { id: "en-US-StephenMultilingualNeural",     name: "🌍 Stephen - متعدد اللغات",   lang: "en-US", category: "multilingual" },
  { id: "en-US-EchoTurboMultilingualNeural",   name: "🌍 Echo Turbo - متعدد اللغات", lang: "en-US", category: "multilingual" },
  { id: "en-US-FableTurboMultilingualNeural",  name: "🌍 Fable Turbo - متعدد اللغات", lang: "en-US", category: "multilingual" },
  { id: "en-US-OnyxTurboMultilingualNeural",   name: "🌍 Onyx Turbo - متعدد اللغات", lang: "en-US", category: "multilingual" },
  { id: "en-US-NovaTurboMultilingualNeural",   name: "🌍 Nova Turbo - متعدد اللغات", lang: "en-US", category: "multilingual" },
  { id: "fr-FR-VivienneMultilingualNeural",    name: "🌍 Vivienne - متعدد اللغات",  lang: "fr-FR", category: "multilingual" },
  { id: "fr-FR-RemyMultilingualNeural",        name: "🌍 Remy - متعدد اللغات",      lang: "fr-FR", category: "multilingual" },
  { id: "de-DE-SeraphinaMultilingualNeural",   name: "🌍 Seraphina - متعدد اللغات", lang: "de-DE", category: "multilingual" },
  { id: "de-DE-FlorianMultilingualNeural",     name: "🌍 Florian - متعدد اللغات",   lang: "de-DE", category: "multilingual" },
  { id: "zh-CN-XiaoxiaoMultilingualNeural",    name: "🌍 Xiaoxiao - متعدد اللغات",  lang: "zh-CN", category: "multilingual" },
  { id: "pt-BR-ThalitaMultilingualNeural",     name: "🌍 Thalita - متعدد اللغات",   lang: "pt-BR", category: "multilingual" },
];

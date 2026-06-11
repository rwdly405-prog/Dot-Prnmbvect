#!/usr/bin/env python3
"""
Persistent Gemini translation server — keeps GeminiClient alive between requests.
Eliminates per-request initialization overhead (~25-40s saved per call).
"""
import asyncio
import json
import sys
import os
from aiohttp import web

PORT = int(os.environ.get("GEMINI_SERVER_PORT", "19999"))
COOKIES_PATH = os.path.join(os.getcwd(), "data", "gemini-cookies.txt")

_client = None
_init_lock = asyncio.Lock()

def parse_cookies(path: str) -> dict:
    wanted = {"__Secure-1PSID", "__Secure-1PSIDTS", "__Secure-3PSID"}
    result = {}
    try:
        with open(path, "r", encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if not line or line.startswith("#"):
                    continue
                parts = line.split("\t")
                if len(parts) >= 7 and parts[5] in wanted:
                    result[parts[5]] = parts[6]
    except Exception:
        pass
    return result

async def _create_client():
    from gemini_webapi import GeminiClient
    cookies = parse_cookies(COOKIES_PATH)
    psid = cookies.get("__Secure-1PSID", "")
    psidts = cookies.get("__Secure-1PSIDTS", "")
    if not psid:
        raise ValueError("__Secure-1PSID غير موجود في ملف الكوكيز")
    client = GeminiClient(secure_1psid=psid, secure_1psidts=psidts)
    await client.init(timeout=60, auto_close=False, close_delay=3600, auto_refresh=True)
    return client

async def get_client():
    global _client
    async with _init_lock:
        if _client is not None:
            return _client
        _client = await _create_client()
        return _client

async def reset_client():
    """Force-reset the client so next get_client() creates a fresh one."""
    global _client
    async with _init_lock:
        if _client is not None:
            try:
                await _client.close()
            except Exception:
                pass
        _client = None

async def generate_with_retry(prompt: str, max_retries: int = 3) -> str:
    """Call generate_content with per-attempt timeout and full client re-init on failure."""
    last_err = None
    for attempt in range(max_retries):
        try:
            client = await get_client()
            # 55-second per-attempt timeout (fits within Node.js 90s AbortSignal)
            raw = await asyncio.wait_for(
                client.generate_content(prompt),
                timeout=55.0,
            )
            text = (getattr(raw, "text", None) or "").strip()
            if text:
                return text
            raise ValueError("نتيجة فارغة من Gemini")
        except Exception as e:
            last_err = e
            print(f"[gemini] attempt {attempt + 1}/{max_retries} failed: {e}", flush=True)
            if attempt < max_retries - 1:
                # Force full re-initialization before retry
                await reset_client()
                await asyncio.sleep(2.0)
    raise last_err

def clean_response(text: str) -> str:
    """Remove common Gemini preambles/postambles that pollute the translation."""
    import re
    lines = text.strip().splitlines()

    # Patterns that indicate a preamble/header line (not actual translation)
    skip_patterns = [
        r"^(here\s+is|here'?s)\b",
        r"^(the\s+)?translation\s*:?$",
        r"^arabic\s+(translation|text)\s*:?$",
        r"^output\s*:?$",
        r"^result\s*:?$",
        r"^note\s*:",
        r"^ملاحظة\s*:",
        r"^إليك\s+الترجمة",
        r"^هذه\s+الترجمة",
        r"^الترجمة\s*(العربية)?\s*:?$",
        r"^\*{1,3}ترجمة\*{1,3}",
        r"^\*{1,3}translation\*{1,3}",
    ]

    # Drop leading lines that match skip patterns
    while lines:
        l = lines[0].strip().lower()
        if any(re.match(p, l, re.IGNORECASE) for p in skip_patterns):
            lines.pop(0)
        else:
            break

    # Drop trailing lines that match skip patterns or are blank
    while lines:
        l = lines[-1].strip().lower()
        if not l or any(re.match(p, l, re.IGNORECASE) for p in skip_patterns):
            lines.pop()
        else:
            break

    result = "\n".join(lines).strip()

    # Strip markdown bold/italic wrappers if the whole text is wrapped
    result = re.sub(r"^\*{1,3}(.+?)\*{1,3}$", r"\1", result, flags=re.DOTALL)

    return result


def extract_code_block(text: str) -> str:
    """Extract content from a markdown code block if present, otherwise return as-is."""
    import re
    match = re.search(r"```(?:text|arabic|ar)?\s*\n(.*?)```", text, re.DOTALL)
    if match:
        return match.group(1).strip()
    # Also handle single-line code blocks
    match = re.search(r"```(?:text|arabic|ar)?\s*(.*?)```", text, re.DOTALL)
    if match:
        return match.group(1).strip()
    return text


def strip_timestamps(text: str) -> str:
    """Remove [HH:MM:SS] timestamps from text, returning clean text for TTS."""
    import re
    # Remove [HH:MM:SS] patterns (with optional space after)
    clean = re.sub(r"\[\d{2}:\d{2}:\d{2}\]\s*", "", text)
    # Collapse multiple newlines into a single space
    clean = re.sub(r"[\r\n]+", " ", clean)
    # Collapse multiple spaces
    clean = re.sub(r"\s{2,}", " ", clean)
    return clean.strip()


async def handle_transcript(request: web.Request) -> web.Response:
    """Extract transcript from a YouTube video URL for a given time range using Gemini."""
    try:
        data = await request.json()
        video_url = (data.get("url") or "").strip()
        start_time = int(data.get("start", 0))
        duration = int(data.get("duration", 60))

        if not video_url:
            return web.json_response({"error": "URL مطلوب"}, status=400)

        client = await get_client()

        start_m = start_time // 60
        start_s = start_time % 60
        end_time = start_time + duration
        end_m = end_time // 60
        end_s = end_time % 60
        time_range = f"{start_m:02d}:{start_s:02d} to {end_m:02d}:{end_s:02d}"

        prompt = (
            f"Watch this YouTube video: {video_url}\n\n"
            f"Your task: extract ALL dialogue and on-screen text from {time_range} (mm:ss format).\n\n"
            "WHAT TO CAPTURE:\n"
            "1. Every word spoken by any character or narrator during this time range\n"
            "2. Any text displayed on-screen that is part of the story (subtitles burned into the video, character name cards, title text, skill/ability names shown on screen)\n"
            "3. Translated subtitles shown on screen if they represent the dialogue\n\n"
            "OUTPUT RULES:\n"
            "- Output the complete dialogue text as a continuous narrative\n"
            "- No timestamps, no speaker labels, no section headers\n"
            "- No preamble, no explanation, no markdown formatting\n"
            "- Preserve the natural speaking order and flow\n"
            "- Include ALL words — do not summarize or skip any dialogue\n"
            "- If there is truly no speech AND no relevant on-screen text: output exactly [no speech]\n"
        )

        response = await client.generate_content(prompt)
        text = (response.text or "").strip()

        if not text or "[no speech]" in text.lower():
            return web.json_response({"transcript": "", "empty": True})

        # Clean any Gemini preamble from the transcript response
        cleaned = clean_response(text)
        return web.json_response({"transcript": cleaned or text})
    except Exception as e:
        return web.json_response({"error": str(e)}, status=500)


async def handle_translate(request: web.Request) -> web.Response:
    try:
        data = await request.json()
        text = (data.get("text") or "").strip()
        context = (data.get("context") or "").strip()
        video_url = (data.get("videoUrl") or "").strip()
        start_time = int(data.get("startTime") or 0)
        if not text:
            return web.json_response({"error": "النص فارغ"}, status=400)

        client = await get_client()

        # Build HH:MM:SS timeframe string from startTime (seconds)
        h = start_time // 3600
        m = (start_time % 3600) // 60
        s = start_time % 60
        timeframe = f"{h:02d}:{m:02d}:{s:02d}"

        context_block = ""
        if context:
            context_block = (
                "PREVIOUS SEGMENT (for context continuity — do NOT retranslate it):\n"
                f"{context}\n\n"
            )

        video_block = ""
        if video_url:
            video_block = (
                f"[VIDEO URL: {video_url}]\n"
                f"[REQUIRED TIMEFRAME: {timeframe}]\n\n"
            )

        prompt = (
            "You are a world-class multilingual subtitle restoration and Arabic localization engine.\n\n"
            "Your job is not simple translation. Your job is to understand broken, noisy, partial, "
            "auto-generated, or mistranscribed speech from any language, recover the intended meaning, "
            "and render it into fluent, natural Arabic as if written by a professional human subtitle editor.\n\n"
            "OUTPUT FORMAT (MANDATORY):\n"
            "- Wrap the entire output in a single ```text code block.\n"
            f"- Prefix EACH sentence or clause with a timestamp in [HH:MM:SS] format, starting from {timeframe} and incrementing logically with the speech flow.\n"
            "- Example: [00:12:34] النص العربي هنا\n"
            "- Output ONLY the timestamped Arabic text inside the code block. No explanations. No notes. No alternatives. No preamble.\n\n"
            "TRANSLATION RULES:\n"
            "1. Translate everything into Arabic — sentences, fragments, names, brands, places, titles, slang, abbreviations, memes, internet expressions, technical terms, mixed-language phrases, numbers, dates, currencies, measurements.\n"
            "2. Foreign names/brands: render naturally in Arabic pronunciation — John→جون, New York→نيويورك, Samsung→سامسونج, Bitcoin→بيتكوين.\n"
            "3. If source text is broken, noisy, duplicated, or corrupted: reconstruct the intended meaning, remove junk/repeated fragments, repair grammar and sentence flow.\n"
            "4. Prioritize meaning over literal wording. Sound like professional Arabic subtitles or dubbing.\n"
            "5. Preserve tone and intent: excitement, humor, sarcasm, anger, urgency, fear, irony, seriousness.\n"
            "6. Handle unclear audio intelligently — infer the most probable meaning from context.\n"
            "7. Use context aggressively — resolve pronouns, cut-off sentences, ambiguous references, speaker continuity.\n"
            "8. Remove filler noise (uh, um, ah, repeated syllables, false starts, auto-caption artifacts).\n"
            "9. Preserve meaningful non-speech elements (laughter, emphasis, interjections).\n"
            "10. If multiple languages are mixed — unify everything into Arabic.\n"
            "11. Translate slang and internet language naturally into Arabic equivalents.\n"
            "12. Translate profanity naturally and accurately. Do not over-censor.\n"
            "13. For technical, gaming, business, and cultural content: use the most natural Arabic equivalent.\n"
            "14. Convert numbers and symbols into readable Arabic forms.\n"
            "15. Keep the translation compact and subtitle-friendly — no robotic, overly literal, or awkward Arabic.\n\n"
            "CRITICAL LENGTH CONSTRAINT: This is a 60-second video segment. Your Arabic output MUST be under 130 words total. "
            "This is strict — count your words. Use short subtitle-style sentences. "
            "If the source text is long, condense and prioritize the most important dialogue. Cut filler and repetition aggressively.\n\n"
            f"{context_block}"
            f"INPUT TEXT:\n{text}\n\n"
            "OUTPUT (```text block only, under 130 words):"
        )

        raw = await generate_with_retry(prompt)

        # Extract content from markdown code block if Gemini wrapped it
        timestamped = extract_code_block(raw)
        if not timestamped:
            timestamped = clean_response(raw)

        # Strip timestamps to get clean text for TTS
        clean_text = strip_timestamps(timestamped)
        if not clean_text:
            clean_text = strip_timestamps(raw)

        return web.json_response({
            "translation": timestamped,  # Full text with [HH:MM:SS] timestamps
            "cleanText": clean_text,     # Timestamps stripped — for TTS
        })
    except Exception as e:
        return web.json_response({"error": str(e)}, status=500)

async def handle_reload(request: web.Request) -> web.Response:
    try:
        await reset_client()
        await get_client()
        return web.json_response({"ok": True, "message": "تم إعادة تهيئة عميل Gemini"})
    except Exception as e:
        return web.json_response({"ok": False, "error": str(e)}, status=500)

async def handle_health(request: web.Request) -> web.Response:
    return web.json_response({"ok": True, "initialized": _client is not None})

app = web.Application()
app.router.add_post("/translate", handle_translate)
app.router.add_post("/transcript", handle_transcript)
app.router.add_post("/reload", handle_reload)
app.router.add_get("/health", handle_health)

if __name__ == "__main__":
    print(f"[gemini_server] Starting on port {PORT}", flush=True)
    web.run_app(app, host="127.0.0.1", port=PORT, print=None)

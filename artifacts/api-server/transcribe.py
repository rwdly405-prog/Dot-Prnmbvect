#!/usr/bin/env python3
"""
Transcribe audio with faster-whisper (base model — better accuracy than tiny).
Usage: transcribe.py <audio_path>
Output: JSON { "text": "...", "speechDuration": X }
  speechDuration = end time of the last detected speech segment (seconds)
"""
import sys
import json

def transcribe(audio_path: str) -> dict:
    from faster_whisper import WhisperModel
    model = WhisperModel("base", device="cpu", compute_type="int8")
    segments, info = model.transcribe(
        audio_path,
        beam_size=5,
        vad_filter=True,
        vad_parameters={"min_silence_duration_ms": 300},
        condition_on_previous_text=False,
        no_speech_threshold=0.4,
        compression_ratio_threshold=2.4,
        hallucination_silence_threshold=2.0,
    )
    texts = []
    last_end = 0.0
    for s in segments:
        t = s.text.strip()
        if t:
            texts.append(t)
            if s.end > last_end:
                last_end = s.end

    return {
        "text": " ".join(texts).strip(),
        "speechDuration": round(last_end, 3),
    }

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "audio path required"}))
        sys.exit(1)
    try:
        result = transcribe(sys.argv[1])
        print(json.dumps(result))
    except Exception as e:
        print(json.dumps({"error": str(e)}))
        sys.exit(1)

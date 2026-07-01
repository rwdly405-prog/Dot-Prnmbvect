# توثيق مشروع مترجم الفيديو - Video Translator

---

## ملخص المشروع

مترجم الفيديو يترجم مقاطع YouTube إلى العربية فورياً مع تزامن صوتي ذكي.
يحول الكلام الإنجليزي إلى عربي محكي ونظيف عبر Gemini AI،
ثم ينطق الترجمة بصوت عربي عبر Edge TTS مع ضبط تلقائي للسرعة.

---

## سلسلة المعالجة (Pipeline)

```
رابط YouTube
    |
    v
yt-dlp  -->  تنزيل مقطع صوتي (60 ثانية)
    |
    v
faster-whisper (base model)  -->  نص إنجليزي + مدة الكلام الحقيقية
    |
    v
Gemini AI  -->  ترجمة عربية كاملة بتوقيتات [HH:MM:SS]
    |
    v
Edge TTS  -->  صوت عربي طبيعي (سرعة 1.0x)
    |
    v
ffmpeg atempo  -->  ضبط سرعة الصوت للتزامن مع الفيديو
    |
    v
React Frontend  -->  تشغيل YouTube + الصوت العربي المزامن
```

---

## التقنيات المستخدمة

| التقنية | الاستخدام |
|---------|-----------|
| Node.js 24 + TypeScript 5.9 | خادم API الرئيسي |
| Express 5 | إطار عمل HTTP |
| React 19 + Vite | واجهة المستخدم |
| Tailwind CSS + Framer Motion | تصميم وحركات |
| Python 3.11 | خوادم AI/ML المساعدة |
| faster-whisper | تحويل الصوت إلى نص |
| gemini_webapi | ترجمة AI عبر Gemini |
| edge_tts | توليد الصوت العربي |
| ffmpeg / ffprobe | معالجة الصوت |
| yt-dlp | تنزيل الصوت من YouTube |
| OpenAPI 3.1 + Orval | عقد API + توليد الكود |
| pnpm workspaces | إدارة المشروع (monorepo) |

---

## ثوابت النظام

```
SEGMENT_DURATION = 60   ثانية  (طول كل مقطع معالجة)
SEGMENT_STRIDE   = 59   ثانية  (التقدم بين المقاطع، 1 ثانية تداخل)
MIN_ATEMPO       = 0.85         (أبطأ سرعة للصوت - يملأ الصمت)
MAX_ATEMPO       = 2.2          (أسرع سرعة للصوت - العربي أطول من الإنجليزي)
TTS_SERVER_PORT  = 19998        (خادم Edge TTS Python)
GEMINI_PORT      = 19999        (خادم Gemini Python)
API_PORT         = 8080         (خادم Express - proxy تحت /api)
```

---

## شجرة الملفات

```
workspace/
├── pnpm-workspace.yaml              # إعداد monorepo
├── tsconfig.base.json               # TypeScript مشترك
├── tsconfig.json                    # ملف الحل الرئيسي
├── package.json                     # أوامر جذرية
│
├── artifacts/
│   ├── api-server/                  # خادم API الرئيسي
│   │   ├── src/
│   │   │   ├── app.ts               # تهيئة Express
│   │   │   ├── index.ts             # نقطة دخول الخادم
│   │   │   ├── lib/
│   │   │   │   └── logger.ts        # Pino logger
│   │   │   └── routes/
│   │   │       ├── index.ts         # مجمع المسارات
│   │   │       ├── health.ts        # GET /healthz
│   │   │       └── translate/
│   │   │           ├── index.ts     # مسارات API الترجمة
│   │   │           ├── jobs.ts      # مخزن المهام (in-memory)
│   │   │           ├── cookies.ts   # إدارة الكوكيز
│   │   │           ├── edge-tts.ts  # توليد الصوت
│   │   │           ├── gemini.ts    # عميل Gemini
│   │   │           └── processor.ts # خط معالجة الفيديو
│   │   ├── gemini_server.py         # خادم Gemini Python
│   │   ├── tts_server.py            # خادم TTS Python
│   │   ├── transcribe.py            # Whisper transcription
│   │   ├── validate_gemini_cookies.py
│   │   ├── build.mjs
│   │   └── data/
│   │       ├── gemini-cookies.txt   # كوكيز Google/Gemini
│   │       └── yt-cookies.txt       # كوكيز YouTube
│   │
│   └── video-translator/            # واجهة React
│       ├── src/
│       │   ├── main.tsx             # React entry point
│       │   ├── App.tsx              # Router + Providers
│       │   ├── pages/
│       │   │   └── Home.tsx         # الصفحة الرئيسية (1451 سطر)
│       │   ├── hooks/
│       │   │   └── use-youtube-url.ts
│       │   └── components/
│       │       ├── pipeline-bar.tsx  # شريط التقدم
│       │       └── ui/              # مكونات shadcn/ui
│       └── vite.config.ts
│
└── lib/
    ├── api-spec/
    │   └── openapi.yaml             # عقد API (OpenAPI 3.1)
    ├── api-client-react/            # React Query hooks (Orval)
    └── api-zod/                     # Zod schemas (Orval)
```

---

## الملفات بالتفصيل

---

### 1. artifacts/api-server/src/app.ts

**الوظيفة:** تهيئة تطبيق Express

```typescript
import express from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";

const app = express();
app.use(pinoHttp({ logger }));   // تسجيل الطلبات
app.use(cors());                  // السماح بالمنشأ المختلف
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api", router);          // جميع المسارات تحت /api
export default app;
```

**الشرح:**
نقطة تهيئة Express. يضيف:
- `pinoHttp` لتسجيل الطلبات (method، url، statusCode فقط)
- `cors()` للسماح بالوصول من أي منشأ (مطلوب للـ Vite frontend)
- المسار الجذري `/api` يربط جميع العمليات

---

### 2. artifacts/api-server/src/index.ts

**الوظيفة:** نقطة دخول الخادم

```typescript
const rawPort = process.env["PORT"];
if (!rawPort) throw new Error("PORT environment variable is required");
const port = Number(rawPort);

app.listen(port, (err) => {
  if (err) { logger.error({ err }, "Error listening"); process.exit(1); }
  logger.info({ port }, "Server listening");
});
```

**الشرح:**
يقرأ متغير البيئة PORT (يوفره الـ workflow) ويبدأ الاستماع.
يتحقق من صحة القيمة ويخرج إذا كانت غير صحيحة.

---

### 3. artifacts/api-server/src/lib/logger.ts

**الوظيفة:** Pino logger مشترك

```typescript
export const logger = pino({
  level: process.env.LOG_LEVEL ?? 'info',
  redact: [
    'req.headers.authorization',
    'req.headers.cookie',
    "res.headers['set-cookie']",
  ],
  // في التطوير: pino-pretty (ملون)
  // في الإنتاج: JSON خام
});
```

**الشرح:**
- `redact` يخفي الكوكيز والتوكن من السجلات للأمان
- في بيئة التطوير يستخدم `pino-pretty` للتسجيل الملون
- في الإنتاج يرسل JSON خام (أكثر كفاءة)

---

### 4. artifacts/api-server/src/routes/translate/index.ts

**الوظيفة:** مسارات API الترجمة الكاملة

```
GET  /api/translate/models              -> قائمة أصوات TTS
GET  /api/translate/cookies/status      -> حالة كوكيز Google
POST /api/translate/cookies             -> حفظ كوكيز Google
DEL  /api/translate/cookies             -> حذف كوكيز Google
GET  /api/translate/yt-cookies/status   -> حالة كوكيز YouTube
POST /api/translate/yt-cookies          -> حفظ كوكيز YouTube
DEL  /api/translate/yt-cookies          -> حذف كوكيز YouTube
POST /api/translate/yt-cookies/validate -> التحقق من كوكيز YouTube
POST /api/translate/cookies/validate    -> التحقق من كوكيز Gemini
POST /api/translate/process             -> بدء معالجة المقطع (async)
GET  /api/translate/status/:jobId       -> حالة المهمة
GET  /api/translate/audio/:jobId        -> ملف الصوت المعالج
```

**الشرح:**
الراوتر الرئيسي. `POST /process` يخلق مهمة فوراً ويبدأ المعالجة في الخلفية.
الواجهة تستطلع `/status/:jobId` كل ثانية حتى تكتمل المهمة.

---

### 5. artifacts/api-server/src/routes/translate/jobs.ts

**الوظيفة:** مخزن المهام في الذاكرة

```typescript
export interface Job {
  jobId: string;            // UUID فريد
  status: JobStatus;        // pending | processing | completed | failed
  progress: string;         // نص عربي للمستخدم
  audioPath: string | null; // مسار الملف الصوتي
  transcript: string | null;   // النص الإنجليزي
  translation: string | null;  // الترجمة العربية بتوقيتات
  suggestedRate: number | null; // سرعة atempo المستخدمة
  videoSlowdown: number | null; // معامل الفيديو (1.0 = طبيعي)
  speechDuration: number | null; // مدة الكلام الحقيقية
  createdAt: number;
}

const MAX_JOBS = 100;        // أقصى عدد مهام
const JOB_TTL_MS = 3600000;  // ساعة واحدة
```

**الشرح:**
يخزن المهام في Map داخلية. يوفر: `createJob()`, `getJob()`, `updateJob()`.
التنظيف التلقائي يحذف أقدم المهام عند تجاوز MAX_JOBS أو انتهاء TTL.

---

### 6. artifacts/api-server/src/routes/translate/cookies.ts

**الوظيفة:** إدارة الكوكيز (Google + YouTube)

```typescript
const COOKIES_FILE    = 'data/gemini-cookies.txt';
const YT_COOKIES_FILE = 'data/yt-cookies.txt';

// الكوكيز المطلوبة لـ Gemini:
const important = [
  '__Secure-1PSID', '__Secure-1PSIDTS', '__Secure-3PSID',
  'SID', 'HSID', 'SSID', 'APISID', 'SAPISID', 'SIDCC', 'NID', 'COMPASS',
];

// عند حفظ كوكيز Google، ينشئ تلقائياً نسخ .youtube.com
// لأن yt-dlp يحتاج كوكيز بنطاق YouTube لتجاوز bot-check
const sharedWithYouTube = ['SID', 'HSID', 'SSID', 'APISID', 'SAPISID', 'SIDCC'];
```

**الوظائف الرئيسية:**
- `saveCookies()` - يصفي ويحفظ كوكيز Google + ينشئ نسخ YouTube
- `getDetailedCookiesStatus()` - يفحص الملف ويتحقق من انتهاء الصلاحية
- `validateGeminiCookies()` - يرسل طلب حقيقي لـ Gemini للتحقق
- `validateYtCookies()` - يستخدم yt-dlp للتحقق من كوكيز YouTube

---

### 7. artifacts/api-server/src/routes/translate/edge-tts.ts

**الوظيفة:** توليد الصوت العربي

```typescript
const TTS_PORT = 19998;  // خادم Python TTS

// يوجه حسب نوع الصوت:
// alloy/nova/echo/coral... -> OpenAI.fm (GPT-4o mini)
// ar-SA-HamedNeural...     -> Microsoft Edge TTS
export async function synthesizeEdgeTTS(
  text: string, voice: string, speed: number, outputPath: string
): Promise<void> {
  if (OPENAI_FM_VOICE_IDS.has(voice.toLowerCase())) {
    return synthesizeOpenAIFM(text, voice, outputPath);
  }
  return synthesizeEdgeTTSVoice(text, voice, speed, outputPath);
}
```

**الأصوات المتاحة:**

أصوات OpenAI.fm (GPT-4o mini):
- alloy, ash, ballad, coral, echo, fable, nova, onyx, sage, shimmer, verse

أصوات Microsoft Edge TTS:
- ar-SA-HamedNeural   -> حامد (السعودية) - ذكر
- ar-SA-ZariyahNeural -> ذرية (السعودية) - أنثى
- ar-EG-ShakirNeural  -> شاكر (مصر) - ذكر
- ar-EG-SalmaNeural   -> سلمى (مصر) - أنثى
- ar-IQ-BasselNeural  -> باسل (العراق)
- ar-IQ-RanaNeural    -> رنا (العراق)
- ar-KW-FahedNeural   -> فهد (الكويت)
- ar-KW-NouraNeural   -> نورا (الكويت)
- en-US-JennyMultilingualNeural -> Jenny متعددة اللغات
- en-US-RyanMultilingualNeural  -> Ryan متعدد اللغات
- fr-FR-RemyMultilingualNeural  -> Remy متعدد اللغات

إذا فشل OpenAI.fm (429/502)، يسقط تلقائياً لـ ar-SA-HamedNeural.

---

### 8. artifacts/api-server/src/routes/translate/gemini.ts

**الوظيفة:** عميل خادم Gemini

```typescript
const PORT = 19999;
const BASE = 'http://127.0.0.1:19999';

export async function translateWithGemini(
  text: string, context?: string,
  videoUrl?: string, startTime?: number
): Promise<{ translation: string; cleanText: string }> {
  if (!_serverReady) await startServer();

  const res = await fetch(`${BASE}/translate`, {
    method: 'POST',
    body: JSON.stringify({ text, context, videoUrl, startTime }),
    signal: AbortSignal.timeout(200_000),  // 200 ثانية
  });
  const data = await res.json();
  return {
    translation: data.translation,  // مع [HH:MM:SS] للعرض
    cleanText: data.cleanText,       // بدون توقيتات للـ TTS
  };
}
```

**الشرح:**
يتحكم في خادم Gemini Python (port 19999). يوفر:
- `translateWithGemini()` - ترجمة النص إلى عربي مع سياق المقطع السابق
- `getTranscriptWithGemini()` - استخراج نص مباشرة من الفيديو (fallback)
- `reloadGeminiServer()` - إعادة تهيئة العميل عند تحديث الكوكيز
- إعادة تشغيل تلقائية عند انهيار الخادم

---

### 9. artifacts/api-server/src/routes/translate/processor.ts

**الوظيفة:** خط معالجة الفيديو الرئيسي (الملف الأهم)

```typescript
const SEGMENT_DURATION = 60;   // ثانية لكل مقطع
const SEGMENT_STRIDE   = 59;   // ثانية تقدم (1 ثانية تداخل)
const MIN_ATEMPO       = 0.85; // أقل سرعة للـ TTS
const MAX_ATEMPO       = 2.2;  // أعلى سرعة للـ TTS

export async function processVideoSegment(options): Promise<void> {
  // الخطوة 1: تنزيل الصوت عبر yt-dlp
  await downloadAudioSegment(videoUrl, startTime, audioInputPath, cookiesArgs);

  // الخطوة 2: تحويل الصوت إلى نص (Whisper base)
  const { text: transcript, speechDuration } = await transcribeWithWhisper(audioInputPath);

  // الخطوة 3: الترجمة العربية عبر Gemini
  const { translation, cleanText } = await translateWithGemini(transcript, prevTranslation);

  // الخطوة 4: توليد صوت TTS بسرعة طبيعية 1.0x
  await synthesizeEdgeTTS(cleanText, voice, 1.0, naturalPath);

  // الخطوة 5: حساب السرعة الذكية
  const naturalDuration  = await getAudioDuration(naturalPath);
  const requiredSpeed    = naturalDuration / speechDuration;
  const ttsSpeed         = Math.min(Math.max(requiredSpeed, MIN_ATEMPO), MAX_ATEMPO);
  const adjustedDuration = naturalDuration / ttsSpeed;
  const videoSlowdown    = speechDuration / adjustedDuration;

  // الخطوة 6: تطبيق atempo عبر ffmpeg
  if (Math.abs(ttsSpeed - 1.0) > 0.02) {
    await applyAtempo(naturalPath, audioOutputPath, ttsSpeed);
  } else {
    await copyFile(naturalPath, audioOutputPath);
  }

  updateJob(jobId, {
    status: 'completed',
    suggestedRate: ttsSpeed,
    videoSlowdown: actualVideoSlowdown,
    speechDuration,
  });
}
```

**تفصيل تنزيل yt-dlp:**
```typescript
// 4 محاولات بالترتيب:
const attempts = [
  { client: 'web',  withCookies: true  },  // الأساسي
  { client: 'ios',  withCookies: false },  // لا يحتاج n-challenge
  { client: 'mweb', withCookies: true  },  // mobile web
  { client: 'web',  withCookies: false },  // بدون كوكيز
];

// مطلوب لـ 2026+:
const jsRuntimesArgs = ['--js-runtimes', 'node:/path/to/node'];
const remoteComponentsArgs = ['--remote-components', 'ejs:github'];
```

**بناء سلسلة atempo:**
```typescript
function buildAtempoChain(speed: number): string {
  if (speed <= 2.0) return `atempo=${speed}`;
  if (speed <= 4.0) return `atempo=2.0,atempo=${speed/2.0}`;
  return `atempo=2.0,atempo=2.0,atempo=${speed/4.0}`;
}
// ffmpeg atempo يدعم فقط 0.5-2.0
// للسرعات أعلى نسلسل فلترين
```

---

### 10. artifacts/api-server/gemini_server.py

**الوظيفة:** خادم Gemini Python الدائم

```python
PORT = 19999
_client = None  # GeminiClient يبقى حياً بين الطلبات

def parse_cookies(path: str) -> dict:
    # يقرأ ملف Netscape cookies ويستخرج:
    # __Secure-1PSID, __Secure-1PSIDTS, __Secure-3PSID
    ...

async def _create_client():
    from gemini_webapi import GeminiClient
    client = GeminiClient(
        secure_1psid=cookies['__Secure-1PSID'],
        secure_1psidts=cookies['__Secure-1PSIDTS']
    )
    await client.init(
        timeout=60,
        auto_close=False,
        close_delay=3600,    # يبقى مفتوحاً ساعة
        auto_refresh=True    # يجدد التوكن تلقائياً
    )

async def generate_with_retry(prompt: str, max_retries=3) -> str:
    # يحاول 3 مرات مع timeout 55 ثانية لكل محاولة
    # يعيد تهيئة العميل كاملاً عند الفشل
    ...

def clean_response(text: str) -> str:
    # يحذف مقدمات Gemini مثل:
    # 'Here is the translation:' / 'الترجمة العربية:'
    ...

def extract_code_block(text: str) -> str:
    # يستخرج المحتوى من blocks مثل: ```text ... ```
    ...

def strip_timestamps(text: str) -> str:
    # يحذف [HH:MM:SS] من النص لاستخدامه في TTS
    ...
```

**بروميت الترجمة المستخدم:**
```
ROLE: Expert Subtitle Localizer & Audio Restorer.
TASK: Translate broken/noisy auto-captions into fluent, dramatic Arabic subtitles.

STRICT CONSTRAINTS:
1. FORMAT: Output ONLY a single Markdown block (```text ... ```).
   NO introductory text, NO explanations, NO notes.
2. TIMESTAMPS: Start at [START_TIME]. Increment +1 second per line.
   Format: [HH:MM:SS] Arabic text. Max 6 Arabic words per line.
3. LANGUAGE: Modern Standard Arabic, CASUAL, NATURAL, DRAMATIC.
   No robotic/formal/archaic words.
4. FIX ERRORS: Repair STT typos using context.
5. LOCALIZATION: Arabize names (John -> جون).
   Convert numbers to Arabic words (50% -> خمسون بالمئة).

[START_TIME]: HH:MM:SS
[PREVIOUS CONTEXT]: ...
[INPUT TO TRANSLATE]: ...
OUTPUT (```text block ONLY):
```

**المسارات:**
- `POST /translate`  -> ترجمة نص إلى عربي
- `POST /transcript` -> استخراج نص من فيديو مباشرة
- `POST /reload`     -> إعادة تهيئة العميل
- `GET  /health`     -> فحص الصحة

---

### 11. artifacts/api-server/tts_server.py

**الوظيفة:** خادم TTS Python الدائم (Port 19998)

```python
import edge_tts
import aiohttp

OPENAI_FM_URL = 'https://www.openai.fm/api/generate'

# Edge TTS: /synthesize
async def handle_synthesize(request):
    text  = data['text']
    voice = data.get('voice', 'ar-SA-HamedNeural')
    rate  = data.get('rate', '+0%')   # مثال: '+15%', '-10%'
    communicate = edge_tts.Communicate(text, voice, rate=rate)
    await communicate.save(tmp_path)
    # يعيد audio/mpeg

# OpenAI.fm: /synthesize-openai
async def handle_synthesize_openai(request):
    voice = data.get('voice', 'alloy')  # alloy/nova/echo/coral...
    form_data = aiohttp.FormData()
    form_data.add_field('input', text)
    form_data.add_field('voice', voice)
    form_data.add_field('generation', str(uuid.uuid4()))
    form_data.add_field('response_format', 'mp3')
    # يرسل لـ openai.fm ويعيد audio/mpeg
```

**الفائدة من الخادم الدائم:**
يحتفظ بمكتبة edge_tts محملة في الذاكرة بين الطلبات،
مما يوفر 2-3 ثواني تأخير لكل مقطع مقارنة بتشغيل subprocess جديد.

---

### 12. artifacts/api-server/transcribe.py

**الوظيفة:** تحويل الصوت إلى نص باستخدام Whisper

```python
from faster_whisper import WhisperModel

def transcribe(audio_path: str) -> dict:
    model = WhisperModel('base', device='cpu', compute_type='int8')
    segments, info = model.transcribe(
        audio_path,
        beam_size=5,                           # دقة البحث
        vad_filter=True,                       # فلتر الصمت (VAD)
        vad_parameters={'min_silence_duration_ms': 300},
        condition_on_previous_text=True,
        no_speech_threshold=0.4,               # عتبة رفض الصمت
        compression_ratio_threshold=2.4,
    )

    texts = []
    last_end = 0.0
    for s in segments:
        if s.text.strip():
            texts.append(s.text.strip())
            last_end = max(last_end, s.end)

    return {
        'text': ' '.join(texts).strip(),
        'speechDuration': round(last_end, 3),  # مدة الكلام الحقيقية
    }
```

**الشرح:**
يستخدم نموذج Whisper `base` (74M معامل) على CPU بنوع int8 للسرعة.
- `vad_filter=True` يحذف مقاطع الصمت من المعالجة
- `speechDuration` = وقت نهاية آخر مقطع كلام (أهم من طول الملف الكلي)
- المخرجات: `{ text: '...', speechDuration: 45.3 }`

---

### 13. artifacts/video-translator/src/App.tsx

**الوظيفة:** تهيئة التطبيق والراوتر

```typescript
const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Route path='/' component={Home} />
          <Route component={NotFound} />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
```

**الشرح:**
- `QueryClientProvider` -> إدارة طلبات API (React Query)
- `WouterRouter` -> تجوال خفيف الوزن مع BASE_URL لـ Replit proxy
- `Toaster` -> إشعارات toast

---

### 14. artifacts/video-translator/src/hooks/use-youtube-url.ts

**الوظيفة:** استخراج video ID من الرابط

```typescript
export function useYoutubeUrl() {
  const [url, setUrl] = useState('');

  const videoId = useMemo(() => {
    const match = url.match(
      /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&?\n]+)/
    );
    return match ? match[1] : null;
  }, [url]);

  return { url, setUrl, videoId, isValid: !!videoId };
}
```

يدعم:
- https://youtu.be/xTUHkr4sBiY
- https://www.youtube.com/watch?v=xTUHkr4sBiY
- https://www.youtube.com/embed/xTUHkr4sBiY

---

### 15. artifacts/video-translator/src/components/pipeline-bar.tsx

**الوظيفة:** شريط تقدم المعالجة

```typescript
function textToPercent(text: string): number {
  if (text.includes('تنزيل') || text.includes('استخراج')) return 20;
  if (text.includes('Whisper') || text.includes('تحويل'))  return 55;
  if (text.includes('ترجمة'))                               return 75;
  if (text.includes('توليد') || text.includes('Edge'))      return 90;
  if (text.includes('اكتمل'))                               return 100;
  return 10;
}

// يعرض:
// تنزيل الصوت -> تحويل لنص -> ترجمة -> توليد صوت -> جاهز!
// مع حركة Framer Motion AnimatePresence
```

---

### 16. artifacts/video-translator/src/pages/Home.tsx

**الوظيفة:** الصفحة الرئيسية (1451 سطر) - قلب التطبيق

**المنطق الرئيسي:**

```typescript
// عنصران صوتيان للتشغيل المتداخل بدون انقطاع
const audioRef  = useRef<HTMLAudioElement>(new Audio());
const audioRef2 = useRef<HTMLAudioElement>(new Audio());

// حراس لمنع قفزات السرعة عند الانتقال بين المقاطع
const currentVideoRateRef   = useRef<number>(1.0);
const requestedVideoRateRef = useRef<number>(1.0);

// التزامن الذكي - يعمل كل 500ms
function syncAudioWithVideo() {
  const videoTime   = player.getCurrentTime();
  const expected    = (videoTime - segStartTime) / videoRate;
  const drift       = audio.currentTime - expected;
  if (Math.abs(drift) > 0.3) {
    audio.currentTime = expected;  // تصحيح الانجراف
  }
}

// الانتقال للمقطع التالي
function advanceToNextSegment() {
  // 1. تبديل الصوتين بدون انقطاع
  // 2. ضبط سرعة الفيديو حسب videoSlowdown الجديد
  // 3. طلب المقطع التالي بعد SEGMENT_STRIDE ثانية
  // 4. 350ms guard لمنع السرعة العالية عند نهاية المقطع
}
```

**الميزات:**
1. Dual Audio - عنصران صوتيان يتبادلان بدون انقطاع
2. Smart Sync - تصحيح الانجراف كل 500ms
3. requestedVideoRateRef guard - يمنع قفزات السرعة عند الانتقال
4. 350ms delayed rate reset - يمنع السرعة العالية عند نهاية المقطع
5. الترجمة بسطر واحد - يعرض سطراً واحداً حسب الوقت الحالي
6. إدارة الكوكيز - واجهة لإضافة/حذف كوكيز Google/YouTube

---

### 17. lib/api-spec/openapi.yaml

**الوظيفة:** عقد API (مصدر الحقيقة)

```yaml
openapi: 3.1.0
info:
  title: Api
  version: 0.1.0

# النقاط النهائية:
# GET  /healthz
# POST /translate/process
#      body: { videoUrl, startTime, voice, translationEngine, forceAudioExtraction }
#      returns: { jobId, status, message }
# GET  /translate/status/{jobId}
#      returns: { jobId, status, progress, audioUrl, transcript,
#                 translation, error, startTime, suggestedRate,
#                 videoSlowdown, speechDuration }
# GET  /translate/audio/{jobId} -> audio/mpeg
# GET  /translate/models -> { voices: TtsVoice[] }
# GET/POST/DEL /translate/cookies
```

يُستخدم بواسطة Orval لتوليد React Query hooks و Zod schemas.

---

## السرعة الذكية - الشرح الكامل بالأمثلة

### لماذا نحتاجها؟
العربية عادةً أطول من الإنجليزي بنسبة 1.5-2x:
- الإنجليزي: 'I will destroy you' (5 كلمات، ~1 ثانية)
- العربي: 'سوف أقوم بتدميرك تمامًا' (7 كلمات، ~2 ثانية)

### مثال عادي (يعمل بشكل مثالي):
```
speechDuration  = 45 ثانية  (مدة الكلام الفعلي من Whisper)
naturalDuration = 80 ثانية  (مدة TTS بسرعة 1.0x)

requiredSpeed   = 80 / 45 = 1.78x
ttsSpeed        = clamp(1.78, 0.85, 2.2) = 1.78x
adjustedDuration = 80 / 1.78 = 44.9 ثانية
videoSlowdown   = 45 / 44.9 = 1.002  (الفيديو يعمل بسرعته الطبيعية تقريباً)
```

### مثال عندما العربي أطول جداً:
```
speechDuration  = 30 ثانية
naturalDuration = 80 ثانية

requiredSpeed   = 80 / 30 = 2.67x  (يتجاوز MAX_ATEMPO!)
ttsSpeed        = clamp(2.67, 0.85, 2.2) = 2.2x  (الحد الأقصى)
adjustedDuration = 80 / 2.2 = 36.4 ثانية
videoSlowdown   = 30 / 36.4 = 0.82  (الفيديو يتباطأ قليلاً)
```

### مثال عندما المقطع هادئ (صمت طويل):
```
speechDuration  = 50 ثانية
naturalDuration = 30 ثانية  (الترجمة قصيرة)

requiredSpeed   = 30 / 50 = 0.6x  (أقل من MIN_ATEMPO!)
ttsSpeed        = clamp(0.6, 0.85, 2.2) = 0.85x  (الحد الأدنى)
adjustedDuration = 30 / 0.85 = 35.3 ثانية
videoSlowdown   = 50 / 35.3 = 1.42  (الفيديو يتسارع قليلاً لملء الصمت)
```

---

## تسلسل الطلبات (Request Flow)

```
1. المستخدم يدخل رابط YouTube ويضغط تشغيل
2. Frontend: POST /api/translate/process
   { videoUrl, startTime: 0, voice: 'ar-SA-HamedNeural' }
3. API يخلق job ويبدأ المعالجة في الخلفية
4. API يرجع فوراً: { jobId: 'uuid', status: 'pending' }
5. Frontend يستطلع كل ثانية: GET /api/translate/status/{jobId}
6. يرجع: { status: 'processing', progress: '⬇️ تنزيل...' }
7. بعد ~60-120 ثانية:
   { status: 'completed', audioUrl: '/api/translate/audio/{jobId}',
     suggestedRate: 1.85, videoSlowdown: 0.97, speechDuration: 45.2 }
8. Frontend يحمل الصوت: GET /api/translate/audio/{jobId}
9. يشغل YouTube + الصوت العربي بالتزامن
10. بعد SEGMENT_STRIDE=59 ثانية، يطلب المقطع التالي تلقائياً
```

---

## نقاط مهمة للمطورين

### 1. yt-dlp يتطلب Node.js لحل n-challenge (2026+)
```
--js-runtimes node:/path/to/node
--remote-components ejs:github
```
بدون هذا، yt-dlp يفشل مع عملاء web/mweb في 2026+

### 2. خوادم Python دائمة
- TTS server: port 19998 (edge_tts + openai.fm)
- Gemini server: port 19999 (gemini_webapi)
- كلاهما يُعاد تشغيله تلقائياً عند الانهيار

### 3. atempo سلسلة مزدوجة لسرعات > 2.0x
```
ffmpeg atempo يدعم فقط 0.5-2.0 في فلتر واحد
2.2x = atempo=2.0,atempo=1.1  (فلتران متسلسلان)
```

### 4. Dual Audio في الواجهة
عنصران HTMLAudioElement يتبادلان بدون انقطاع:
- `audioRef`  -> الصوت الحالي
- `audioRef2` -> الصوت القادم (محمل مسبقاً)
عند الانتقال، يتبادل الدورين للتشغيل المتواصل

### 5. الكوكيز تُنسخ تلقائياً
عند حفظ كوكيز Google، يُنشئ النظام أسطر .youtube.com
من الكوكيز المشتركة (SID, HSID, SSID, APISID, SAPISID, SIDCC)
حتى يتمكن yt-dlp من تجاوز كشف البوت

### 6. معدل السرعة من الواجهة
```
rawRate  = speechDuration / audio.duration
       = 1 / videoSlowdown
videoRate يضبط سرعة YouTube player
عندما videoSlowdown = 1.0 -> الفيديو يعمل بسرعة طبيعية
```

---

## أوامر التشغيل

```bash
# تشغيل خادم API
pnpm --filter @workspace/api-server run dev

# تشغيل واجهة React
pnpm --filter @workspace/video-translator run dev

# فحص الأنواع
pnpm run typecheck

# إعادة توليد API hooks
pnpm --filter @workspace/api-spec run codegen
```

---

تم إنشاء هذا التوثيق بتاريخ: 2026-07-01
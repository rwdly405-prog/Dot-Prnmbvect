# \u0645\u0639\u062f\u0627\u062a \u062a\u0648\u062b\u064a\u0642 \u0645\u0634\u0631\u0648\u0639 \u0645\u062a\u0631\u062c\u0645 \u0627\u0644\u0641\u064a\u062f\u064a\u0648

---

## \u0645\u0644\u062e\u0635 \u0645\u0634\u0631\u0648\u0639\u064a

\u0645\u062a\u0631\u062c\u0645 \u0627\u0644\u0641\u064a\u062f\u064a\u0648 \u2022 Video Translator
\u0645\u0634\u0631\u0648\u0639 \u064a\u062a\u0631\u062c\u0645 \u0645\u0642\u0627\u0637\u0639 YouTube \u0625\u0644\u0649 \u0627\u0644\u0639\u0631\u0628\u064a\u0629 \u0641\u0648\u0631\u064a\u0627\u064b \u0645\u0639 \u062a\u0632\u0627\u0645\u0646 \u0635\u0648\u062a\u064a \u0630\u0643\u064a. \u064a\u062d\u0648\u0644 \u0627\u0644\u0643\u0644\u0627\u0645 \u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a \u0625\u0644\u0649 \u0639\u0631\u0628\u064a \u0645\u062d\u0643\u064a \u0648\u0646\u0638\u064a\u0641 \u0639\u0628\u0631 Gemini AI \u060c \u062b\u0645 \u064a\u0646\u0637\u0642 \u0627\u0644\u062a\u0631\u062c\u0645\u0629 \u0628\u0635\u0648\u062a \u0639\u0631\u0628\u064a \u0639\u0628\u0631 Edge TTS \u0645\u0639 \u062a\u0632\u0627\u0645\u0646 \u0627\u0644\u0635\u0648\u062a \u0645\u0639 \u0627\u0644\u0641\u064a\u062f\u064a\u0648 \u0628\u0633\u0631\u0639\u0629 \u0630\u0643\u064a\u0629.

## \u0647\u064a\u0643\u0644 \u0627\u0644\u0639\u0645\u0644

```
YouTube Video URL
      |
      v
yt-dlp -- \u062a\u0646\u0632\u064a\u0644 \u0645\u0642\u0637\u0639 \u0635\u0648\u062a\u064a (60\u062b)
      |
      v
Whisper base -- \u062a\u062d\u0648\u064a\u0644 \u0627\u0644\u0635\u0648\u062a \u0625\u0644\u0649 \u0646\u0635 \u0625\u0646\u062c\u0644\u064a\u0632\u064a + \u0645\u062f\u0629 \u0627\u0644\u0643\u0644\u0627\u0645
      |
      v
Gemini AI -- \u062a\u0631\u062c\u0645\u0629 \u0627\u0644\u0646\u0635 \u0625\u0644\u0649 \u0639\u0631\u0628\u064a \u0628\u062a\u0648\u0642\u064a\u062a\u0627\u062a [HH:MM:SS]
      |
      v
Edge TTS -- \u062a\u0648\u0644\u064a\u062f \u0627\u0644\u0635\u0648\u062a \u0627\u0644\u0639\u0631\u0628\u064a (\u0635\u0648\u062a \u0637\u0628\u064a\u0639\u064a)
      |
      v
ffmpeg atempo -- \u0636\u0628\u0637 \u0633\u0631\u0639\u0629 \u0627\u0644\u0635\u0648\u062a \u0644\u0644\u062a\u0632\u0627\u0645\u0646 \u0645\u0639 \u0627\u0644\u0641\u064a\u062f\u064a\u0648
      |
      v
Frontend (React+Vite) -- \u062a\u0634\u063a\u064a\u0644 YouTube + \u0627\u0644\u0635\u0648\u062a \u0627\u0644\u0639\u0631\u0628\u064a \u0627\u0644\u0645\u0632\u0627\u0645\u0646
```

## \u0627\u0644\u062a\u0643\u062a\u0644\u0648\u062c\u0627\u062a

- **Backend**: Node.js 24 + Express 5 + TypeScript 5.9
- **Frontend**: React 19 + Vite + Tailwind CSS + Framer Motion
- **AI/ML**: Python 3.11 + faster-whisper + gemini_webapi + edge_tts
- **Build**: esbuild + pnpm workspaces (monorepo)
- **API Contracts**: OpenAPI 3.1.0 + Orval codegen
- **Audio**: ffmpeg (atempo filter), ffprobe

## \u0634\u062c\u0631\u0629 \u0627\u0644\u0645\u0644\u0641\u0627\u062a

```
/home/runner/workspace/
\u251c\u2500\u2500 pnpm-workspace.yaml          # \u062a\u0643\u0648\u064a\u0646 \u0627\u0644\u0645\u0646\u0648\u0631\u064a\u0628\u0648
\u251c\u2500\u2500 tsconfig.base.json           # \u0625\u0639\u062f\u0627\u062f\u0627\u062a TypeScript \u0627\u0644\u0645\u0634\u062a\u0631\u0643\u0629
\u251c\u2500\u2500 tsconfig.json               # \u0645\u0644\u0641 \u0627\u0644\u062d\u0644 \u0627\u0644\u0631\u064a\u0626\u064a\u0633\u064a
\u251c\u2500\u2500 package.json                # \u0627\u0644\u0627\u062a\u0641\u0627\u0642\u064a\u0627\u062a \u0648\u0627\u0644\u0645\u0647\u0627\u0645 \u0627\u0644\u062c\u0630\u0631\u064a\u0629
\u251c\u2500\u2500 artifacts/
\u2502   \u251c\u2500\u2500 api-server/           # \u062e\u0627\u062f\u0645 API
\u2502   \u2502   \u251c\u2500\u2500 src/
\u2502   \u2502   \u2502   \u251c\u2500\u2500 app.ts              # \u062a\u0647\u064a\u0626\u0629 Express
\u2502   \u2502   \u2502   \u251c\u2500\u2500 index.ts            # \u062f\u062e\u0648\u0644 \u0627\u0644\u062e\u0627\u062f\u0645
\u2502   \u2502   \u2502   \u251c\u2500\u2500 lib/
\u2502   \u2502   \u2502   \u2502   \u2514\u2500\u2500 logger.ts     # Pino logger
\u2502   \u2502   \u2502   \u2514\u2500\u2500 routes/
\u2502   \u2502   \u2502       \u251c\u2500\u2500 index.ts          # \u0645\u062c\u0645\u0639 \u0627\u0644\u0645\u0633\u0627\u0631\u0627\u062a
\u2502   \u2502   \u2502       \u251c\u2500\u2500 health.ts        # healthz endpoint
\u2502   \u2502   \u2502       \u2514\u2500\u2500 translate/
\u2502   \u2502   \u2502           \u251c\u2500\u2500 index.ts         # API routes (process, status, audio)
\u2502   \u2502   \u2502           \u251c\u2500\u2500 jobs.ts          # Job store (in-memory)
\u2502   \u2502   \u2502           \u251c\u2500\u2500 cookies.ts       # Cookie management
\u2502   \u2502   \u2502           \u251c\u2500\u2500 edge-tts.ts      # TTS synthesis
\u2502   \u2502   \u2502           \u251c\u2500\u2500 gemini.ts        # Gemini client
\u2502   \u2502   \u2502           \u2514\u2500\u2500 processor.ts    # Pipeline logic
\u2502   \u2502   \u251c\u2500\u2500 gemini_server.py     # Python Gemini server
\u2502   \u2502   \u251c\u2500\u2500 tts_server.py       # Python TTS server
\u2502   \u2502   \u251c\u2500\u2500 transcribe.py       # Whisper transcription
\u2502   \u2502   \u2514\u2500\u2500 data/
\u2502   \u2502       \u251c\u2500\u2500 gemini-cookies.txt  # Google cookies
\u2502   \u2502       \u2514\u2500\u2500 yt-cookies.txt      # YouTube cookies
\u2502   \u2502
\u2502   \u2514\u2500\u2500 video-translator/       # \u0648\u0627\u062c\u0647\u0629 React
\u2502       \u251c\u2500\u2500 src/
\u2502       \u2502   \u251c\u2500\u2500 main.tsx            # React entry
\u2502       \u2502   \u251c\u2500\u2500 App.tsx             # Router + providers
\u2502       \u2502   \u251c\u2500\u2500 pages/
\u2502       \u2502   \u2502   \u2514\u2500\u2500 Home.tsx     # Main UI
\u2502       \u2502   \u251c\u2500\u2500 hooks/
\u2502       \u2502   \u2502   \u251c\u2500\u2500 use-toast.ts
\u2502       \u2502   \u2502   \u2514\u2500\u2500 use-youtube-url.ts
\u2502       \u2502   \u2514\u2500\u2500 components/
\u2502       \u2502       \u251c\u2500\u2500 pipeline-bar.tsx  # Progress UI
\u2502       \u2502       \u2514\u2500\u2500 ui/             # shadcn components
\u2502       \u2514\u2500\u2500 vite.config.ts
\u2502
\u251c\u2500\u2500 lib/
\u2502   \u251c\u2500\u2500 api-spec/              # OpenAPI spec
\u2502   \u2502   \u2514\u2500\u2500 openapi.yaml
\u2502   \u251c\u2500\u2500 api-client-react/       # Orval hooks
\u2502   \u2514\u2500\u2500 api-zod/               # Zod schemas
\u2502
\u2514\u2500\u2500 scripts/                  # Shared scripts
    \u2514\u2500\u2500 src/
        \u2514\u2500\u2500 hello.ts
```

---

## \u0627\u0644\u0645\u0644\u0641\u0627\u062a \u0628\u0627\u0644\u062a\u0641\u0635\u064a\u0644

---

### 1. `pnpm-workspace.yaml`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/pnpm-workspace.yaml`

```yaml
packages:
  - "artifacts/*"
  - "lib/*"
  - "scripts"
catalog:
  typescript: ^5.9.0
  # ... (shared versions)
```

**\u0627\u0644\u0634\u0631\u062d**: \u0645\u0644\u0641 \u062a\u0643\u0648\u064a\u0646 \u0645\u0646\u0648\u0631\u064a\u0628\u0648 pnpm. \u064a\u062d\u062f\u062f \u0627\u0644\u0628\u0643\u062c\u0627\u062a \u0627\u0644\u0645\u0648\u062c\u0648\u062f\u0629 \u0641\u064a \u0627\u0644\u0645\u0634\u0631\u0648\u0639: `artifacts/*` (\u0627\u0644\u062a\u0637\u0628\u064a\u0642\u0627\u062a \u0627\u0644\u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0646\u0634\u0631), `lib/*` (\u0627\u0644\u0645\u0643\u062a\u0628\u0627\u062a \u0627\u0644\u0645\u0634\u062a\u0631\u0643\u0629), `scripts` (\u0627\u0644\u0623\u062f\u0648\u0627\u062a \u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645\u0629). \u064a\u0648\u0641\u0631 \u0623\u064a\u0636\u0627 `catalog` \u0644\u062a\u0648\u062d\u064a\u062f \u0625\u0635\u062f\u0627\u0631\u0627\u062a \u0627\u0644\u062d\u0632\u0645.

---

### 2. `tsconfig.base.json`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/tsconfig.base.json`

```json
{
  "compilerOptions": {
    "target": "ES2024",
    "lib": ["ES2024"],
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "noEmit": true,
    "isolatedModules": true,
  }
}
```

**\u0627\u0644\u0634\u0631\u062d**: \u0625\u0639\u062f\u0627\u062f\u0627\u062a TypeScript \u0627\u0644\u0645\u0634\u062a\u0631\u0643\u0629 \u0644\u0644\u0645\u0634\u0631\u0648\u0639. \u062a\u062d\u062f\u062f `target: ES2024` \u060c `module: NodeNext` \u060c `strict: true` \u060c `noEmit: true` (\u0644\u0623\u062f\u0627\u0621 \u0641\u0642\u0637). \u062a\u0633\u062a\u062e\u062f\u0645\u0647 \u0627\u0644\u0628\u0643\u062c\u0627\u062a \u0627\u0644\u062b\u0645\u0631\u064a\u0629 \u0644\u0627\u0645 \u0643\u062c\u0630\u0631 \u0639\u0646\u0637\u0631\u064a.

---

### 3. `artifacts/api-server/src/app.ts`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/artifacts/api-server/src/app.ts`

```typescript
import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";

const app: Express = express();

app.use(pinoHttp({ logger, serializers: { ... } }));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api", router);

export default app;
```

**\u0627\u0644\u0634\u0631\u062d**: \u062a\u0647\u064a\u0626\u0629 \u062a\u0637\u0628\u064a\u0642 Express. \u064a\u0636\u064a\u0641 `pinoHttp` \u0644\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062a \u0628\u0627\u0633\u062a\u062e\u062f\u0627\u0645 Pino, `cors` \u0644\u0644\u0633\u0645\u0627\u062d \u0628\u0627\u0644\u0645\u0646\u0627\u0634\u0629, `express.json` \u0644\u0645\u0639\u0627\u0644\u062c\u0629 JSON. \u064a\u0631\u0628\u0637 \u0627\u0644\u0645\u0633\u0627\u0631\u0627\u062a \u062a\u062d\u062a `/api`.

---

### 4. `artifacts/api-server/src/index.ts`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/artifacts/api-server/src/index.ts`

```typescript
import app from "./app";
import { logger } from "./lib/logger";

const rawPort = process.env["PORT"];
if (!rawPort) throw new Error("PORT environment variable is required");
const port = Number(rawPort);

app.listen(port, (err) => {
  if (err) { logger.error({ err }, "Error listening"); process.exit(1); }
  logger.info({ port }, "Server listening");
});
```

**\u0627\u0644\u0634\u0631\u062d**: \u0646\u0642\u0637\u0629 \u062f\u062e\u0648\u0644 \u0627\u0644\u062e\u0627\u062f\u0645. \u062a\u0637\u0644\u0628 \u0645\u062a\u063a\u064a\u0631 \u0628\u064a\u0626\u0629 `PORT` (\u064a\u0631\u0633\u0645\u0647 \u0627\u0644\u062e\u0627\u062f\u0645). \u062a\u0639\u062f \u0627\u0644\u0627\u0633\u062a\u0645\u0627\u0639 \u0648\u062a\u0633\u062c\u0644 \u0641\u064a `logger.info`.

---

### 5. `artifacts/api-server/src/lib/logger.ts`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/artifacts/api-server/src/lib/logger.ts`

```typescript
import pino from "pino";

const isProduction = process.env.NODE_ENV === "production";

export const logger = pino({
  level: process.env.LOG_LEVEL ?? "info",
  redact: [
    "req.headers.authorization",
    "req.headers.cookie",
    "res.headers['set-cookie']",
  ],
  ...(isProduction ? {} : {
    transport: { target: "pino-pretty", options: { colorize: true } },
  }),
});
```

**\u0627\u0644\u0634\u0631\u062d**: \u0627\u0646\u0633\u062a\u0627\u0646\u0633 Pino logger \u0645\u0633\u062a\u062e\u062f\u0645 \u0639\u0628\u0631 \u0627\u0644\u0645\u0634\u0631\u0648\u0639. \u064a\u062d\u0630\u0641 \u0645\u0639\u0644\u0648\u0645\u0627\u062a \u062d\u0633\u0627\u0633\u064a\u0629 (Authorization, Cookie) \u0628\u0648\u0627\u0633\u0637\u0629 `redact`. \u0641\u064a \u0628\u064a\u0626\u0629 \u0627\u0644\u062a\u0637\u0648\u064a\u0631 \u060c \u064a\u0633\u062a\u062e\u062f\u0645 `pino-pretty` \u0644\u0644\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u0645\u0644\u0648\u0646.

---

### 6. `artifacts/api-server/src/routes/index.ts`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/artifacts/api-server/src/routes/index.ts`

```typescript
import { Router, type IRouter } from "express";
import healthRouter from "./health";
import translateRouter from "./translate/index.js";

const router: IRouter = Router();
router.use(healthRouter);
router.use(translateRouter);

export default router;
```

**\u0627\u0644\u0634\u0631\u062d**: \u0645\u062c\u0645\u0639 \u0627\u0644\u0645\u0633\u0627\u0631\u0627\u062a. \u064a\u0631\u0628\u0637 \u0645\u0633\u0627\u0631\u0629 `health` (healthz) \u0648\u0645\u0633\u0627\u0631\u0629 `translate` (\u062c\u0645\u064a\u0639 \u0627\u0644\u0639\u0645\u0644\u064a\u0627\u062a \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629).

---

### 7. `artifacts/api-server/src/routes/health.ts`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/artifacts/api-server/src/routes/health.ts`

```typescript
import { Router, type IRouter } from "express";
import { HealthCheckResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/healthz", (_req, res) => {
  const data = HealthCheckResponse.parse({ status: "ok" });
  res.json(data);
});

export default router;
```

**\u0627\u0644\u0634\u0631\u062d**: \u0646\u0642\u0637\u0629 \u0641\u062d\u0635 \u0627\u0644\u0635\u062d\u0629. \u062a\u0639\u062f `GET /healthz` \u062a\u0627\u0628\u0639 \u0644\u062a\u0633\u0644\u064a\u0645 \u0627\u0633\u062a\u062c\u0627\u0628\u0629 JSON `{status: "ok"}`. \u062a\u0633\u062a\u062e\u062f\u0645 Zod schema \u0645\u0646 `@workspace/api-zod` \u0644\u0644\u062a\u0623\u0643\u064a\u062f.

---

### 8. `artifacts/api-server/src/routes/translate/index.ts`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/artifacts/api-server/src/routes/translate/index.ts`

```typescript
import { Router, type IRouter } from "express";
import { createReadStream, existsSync } from "fs";
import { ProcessVideoBody, GetJobStatusParams, GetAudioParams } from "@workspace/api-zod";
import { createJob, getJob } from "./jobs.js";
import { processVideoSegment, getAudioPath, TTS_VOICES } from "./processor.js";
import { saveCookies, deleteCookies, hasCookies, ... } from "./cookies.js";

const router: IRouter = Router();

// GET /translate/models -- returns TTS voice list
// Cookie management: GET/POST/DELETE /translate/cookies/*
// POST /translate/process -- starts video processing (async)
// GET /translate/status/:jobId -- gets job status
// GET /translate/audio/:jobId -- streams audio file
```

**\u0627\u0644\u0634\u0631\u062d**: \u0627\u0644\u0631\u0627\u0626\u062f \u0627\u0644\u0631\u0626\u064a\u0633\u064a \u0644\u0639\u0645\u0644\u064a\u0627\u062a \u0627\u0644\u062a\u0631\u062c\u0645\u0629. \u064a\u062d\u062a\u0648\u064a \u0639\u0644\u0649:
- `/translate/models` -- \u0627\u0633\u062a\u0631\u062c\u0627\u0639 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0623\u0635\u0648\u0627\u062a
- `/translate/cookies/*` -- \u0625\u062f\u0627\u0631\u0629 \u0643\u0648\u0643\u064a\u0632 Google/YouTube
- `/translate/yt-cookies/*` -- \u0625\u062f\u0627\u0631\u0629 \u0643\u0648\u0643\u064a\u0632 \u064a\u0648\u062a\u064a\u0648\u0628
- `POST /translate/process` -- \u064a\u0628\u062f\u0623 \u0645\u0639\u0627\u0644\u062c\u0629 \u0645\u0642\u0637\u0639 (\u063a\u064a\u0631 \u0645\u062a\u0632\u0627\u0645\u0646)
- `GET /translate/status/:jobId` -- \u0627\u0633\u062a\u0639\u0631\u0627\u0636 \u062d\u0627\u0644\u0629 \u0627\u0644\u0645\u0647\u0645\u0629
- `GET /translate/audio/:jobId` -- \u0628\u062b \u0645\u0644\u0641 \u0627\u0644\u0635\u0648\u062a \u0643\u0645\u0631\u0627\u062a audio/mpeg

---

### 9. `artifacts/api-server/src/routes/translate/jobs.ts`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/artifacts/api-server/src/routes/translate/jobs.ts`

```typescript
import { randomUUID } from "crypto";

export type JobStatus = "pending" | "processing" | "completed" | "failed";

export interface Job {
  jobId: string;
  status: JobStatus;
  progress: string;
  audioPath: string | null;
  transcript: string | null;
  translation: string | null;
  error: string | null;
  startTime: number | null;
  suggestedRate: number | null;
  videoSlowdown: number | null;
  speechDuration: number | null;
  createdAt: number;
}

const jobs = new Map<string, Job>();
const MAX_JOBS = 100;
const JOB_TTL_MS = 60 * 60 * 1000;

function cleanOldJobs() { ... }

export function createJob(startTime: number): Job {
  cleanOldJobs();
  const jobId = randomUUID();
  const job: Job = { jobId, status: "pending", ... };
  jobs.set(jobId, job);
  return job;
}

export function getJob(jobId: string): Job | undefined { return jobs.get(jobId); }

export function updateJob(jobId: string, updates: Partial<Job>) {
  const job = jobs.get(jobId);
  if (job) { Object.assign(job, updates); jobs.set(jobId, job); }
}
```

**\u0627\u0644\u0634\u0631\u062d**: \u0645\u062e\u0632\u0646 \u0627\u0644\u0645\u0647\u0627\u0645 \u0627\u0644\u0645\u0624\u0642\u062a (in-memory Map). \u0643\u0644 \u0645\u0647\u0645\u0629 \u062a\u062d\u062a\u0648\u064a \u0639\u0644\u0649: jobId, status, progress, audioPath, transcript, translation, error, startTime, suggestedRate (\u0633\u0631\u0639\u0629 TTS), videoSlowdown (\u0645\u0639\u0627\u0645\u0644 \u0625\u0628\u0637\u0627\u0621 \u0627\u0644\u0641\u064a\u062f\u064a\u0648), speechDuration (\u0645\u062f\u0629 \u0627\u0644\u0643\u0644\u0627\u0645 \u0627\u0644\u062d\u0642\u064a\u0642\u064a\u0629). \u064a\u062a\u0645 \u062a\u0646\u0638\u064a\u0641 \u0627\u0644\u0645\u0647\u0627\u0645 \u0627\u0644\u0642\u062f\u064a\u0645\u0629 (MAX_JOBS=100, TTL=1 \u0633\u0627\u0639\u0629).

---

### 10. `artifacts/api-server/src/routes/translate/cookies.ts`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/artifacts/api-server/src/routes/translate/cookies.ts`

```typescript
import { writeFile, unlink, access, readFile } from "fs/promises";
import { join } from "path";

const COOKIES_FILE = join(process.cwd(), "data", "gemini-cookies.txt");
const YT_COOKIES_FILE = join(process.cwd(), "data", "yt-cookies.txt");

export function getCookiesPath(): string { return COOKIES_FILE; }

function quickParseCookies(content: string) {
  const hasPSID = content.includes("__Secure-1PSID");
  const hasPSIDTS = content.includes("__Secure-1PSIDTS");
  const hasYouTube = content.includes(".youtube.com");
  const hasGoogle = content.includes(".google.com");
  const hasGemini = content.includes(".gemini.google.com") || (hasGoogle && hasPSID);
  return { hasPSID, hasPSIDTS, hasYouTube, hasGoogle, hasGemini };
}

export async function getDetailedCookiesStatus(): Promise<CookieValidation> { ... }
export async function hasCookies(): Promise<boolean> { ... }
export async function saveCookies(content: string): Promise<void> { ... }
export async function deleteCookies(): Promise<void> { ... }

// YouTube cookies
export function getYtCookiesPath(): string { return YT_COOKIES_FILE; }
export async function getYtCookiesStatus(): Promise<YtCookieStatus> { ... }
export async function hasYtCookies(): Promise<boolean> { ... }
export async function saveYtCookies(content: string): Promise<void> { ... }
export async function validateYtCookies(): Promise<YtCookieValidation> { ... }
export async function validateGeminiCookies(): Promise<GeminiCookieValidation> { ... }
```

**\u0627\u0644\u0634\u0631\u062d**: \u0625\u062f\u0627\u0631\u0629 \u0643\u0648\u0643\u064a\u0632 Google/Gemini \u0648\u064a\u0648\u062a\u064a\u0648\u0628. \u064a\u062d\u0641\u0638 \u0643\u0648\u0643\u064a\u0632 \u0645\u062a\u0635\u0641\u062d\u064a\u0640\u0629 Netscape \u0641\u064a `data/gemini-cookies.txt` \u0648`data/yt-cookies.txt`. \u064a\u0642\u0648\u0645 \u0628\u062a\u062d\u0644\u064a\u0644 \u0627\u0644\u0643\u0648\u0643\u064a\u0632 \u0648\u0627\u0644\u062a\u0623\u0643\u062f \u0645\u0646 \u0635\u0644\u0627\u062d\u064a\u062a\u0647\u0627. \u0645\u0646 \u0627\u0644\u0645\u0624\u0634\u0631: `__Secure-1PSID`, `__Secure-1PSIDTS`, `SID`, `HSID`, `APISID`, `SAPISID`, `SIDCC`, `NID`, `COMPASS`.

---

### 11. `artifacts/api-server/src/routes/translate/edge-tts.ts`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/artifacts/api-server/src/routes/translate/edge-tts.ts`

```typescript
import { execFile, ChildProcess } from "child_process";
import { join } from "path";
import { existsSync } from "fs";
import { writeFile } from "fs/promises";
import { logger } from "../../lib/logger.js";

const TTS_SERVER_SCRIPT = join(process.cwd(), "tts_server.py");
const TTS_PORT = 19998;
const TTS_BASE = `http://127.0.0.1:${TTS_PORT}`;

let _serverProc: ChildProcess | null = null;
let _serverReady = false;

async function waitReady(ms = 30_000): Promise<void> { ... }
function startServer(): Promise<void> { ... }

export async function synthesizeEdgeTTS(text, voice, speed, outputPath): Promise<void> {
  if (OPENAI_FM_VOICE_IDS.has(voice.toLowerCase())) {
    return synthesizeOpenAIFM(text, voice, outputPath);
  }
  return synthesizeEdgeTTSVoice(text, voice, speed, outputPath);
}

async function synthesizeOpenAIFM(text, voice, outputPath): Promise<void> { ... }
async function synthesizeEdgeTTSVoice(text, voice, speed, outputPath): Promise<void> { ... }

export const EDGE_TTS_VOICES = [
  // OpenAI.fm voices (GPT-4o mini): alloy, ash, ballad, coral, echo, fable, nova, onyx, sage, shimmer, verse
  // Edge TTS voices: ar-SA-HamedNeural, ar-SA-ZariyahNeural, ar-EG-ShakirNeural, ar-EG-SalmaNeural, etc.
];
```

**\u0627\u0644\u0634\u0631\u062d**: \u062a\u0648\u0644\u064a\u062f \u0627\u0644\u0635\u0648\u062a \u0627\u0644\u0639\u0631\u0628\u064a \u0628\u0648\u0627\u0633\u0637\u0629 \u062e\u0627\u062f\u0645 TTS Python \u0645\u062f\u064a\u062f. \u064a\u062f\u0639\u0645 \u0635\u0648\u062a\u064a\u0646:
1. **OpenAI.fm** (GPT-4o mini): alloy, nova, echo, ... \u2014 \u0635\u0648\u062a \u0637\u0628\u064a\u0639\u064a \u0639\u0627\u0644\u064a \u0627\u0644\u062c\u0648\u062f\u0629 \u0628\u0644\u0643\u0646 \u0642\u062f \u064a\u062a\u062d\u062f\u0631 \u0628\u0640 429/502
2. **Edge TTS** (Microsoft): ar-SA-HamedNeural, ar-SA-ZariyahNeural, ... \u2014 \u0635\u0648\u062a \u0639\u0631\u0628\u064a \u0628\u062c\u0648\u062f\u0629 \u062c\u064a\u062f\u0629 \u0648\u0645\u0633\u062a\u0642\u0631

\u0625\u0630\u0627 \u0641\u0634\u0644 OpenAI.fm \u060c \u064a\u062a\u0645 \u0627\u0644\u0633\u0642\u0648\u0637 \u062a\u0644\u0642\u0627\u0626\u064a\u0627\u064b \u0625\u0644\u0649 Edge TTS.

---

### 12. `artifacts/api-server/src/routes/translate/gemini.ts`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/artifacts/api-server/src/routes/translate/gemini.ts`

```typescript
import { execFile, ChildProcess } from "child_process";
import { join } from "path";
import { logger } from "../../lib/logger.js";

const PYTHON = "/home/runner/workspace/.pythonlibs/bin/python3";
const SERVER_SCRIPT = join(process.cwd(), "gemini_server.py");
const PORT = 19999;
const BASE = `http://127.0.0.1:${PORT}`;

let _serverProc: ChildProcess | null = null;
let _serverReady = false;

async function waitReady(ms = 40_000): Promise<void> { ... }
function startServer(): Promise<void> { ... }

export async function reloadGeminiServer(): Promise<void> { ... }

export async function getTranscriptWithGemini(
  videoUrl: string, startTime: number, duration: number
): Promise<string> { ... }

export interface TranslationResult {
  translation: string;  // with [HH:MM:SS] timestamps
  cleanText: string;    // stripped timestamps for TTS
}

export async function translateWithGemini(
  text: string, context?: string, videoUrl?: string, startTime?: number
): Promise<TranslationResult> {
  const res = await fetch(`${BASE}/translate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, context, videoUrl, startTime }),
    signal: AbortSignal.timeout(200_000),
  });
  const data = await res.json() as { translation?: string; cleanText?: string; error?: string };
  return { translation: data.translation!, cleanText: data.cleanText ?? "..." };
}
```

**\u0627\u0644\u0634\u0631\u062d**: \u062a\u062d\u0643\u0645 \u062e\u0627\u062f\u0645 Gemini Python \u0627\u0644\u0645\u062f\u064a\u062f. \u064a\u0628\u062f\u0623 \u0627\u0644\u062e\u0627\u062f\u0645 \u0648\u064a\u062d\u0627\u0641\u0638 \u0639\u0644\u0649 \u0627\u0644\u0627\u062a\u0635\u0627\u0644 \u0645\u0646 \u062e\u0644\u0627\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062a. \u064a\u0648\u0641\u0631:
- `translateWithGemini()` -- \u062a\u0631\u062c\u0645\u0629 \u0627\u0644\u0646\u0635 \u0625\u0644\u0649 \u0639\u0631\u0628\u064a \u0645\u0639 \u062a\u0648\u0642\u064a\u062a\u0627\u062a + context \u0645\u0646 \u0627\u0644\u0645\u0642\u0637\u0639 \u0627\u0644\u0633\u0627\u0628\u0642
- `getTranscriptWithGemini()` -- \u0627\u0633\u062a\u062e\u0631\u0627\u062c \u0627\u0644\u0646\u0635 \u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0646 \u0627\u0644\u0641\u064a\u062f\u064a\u0648 \u0628\u0648\u0627\u0633\u0637\u0629 Gemini (fallback)
- `reloadGeminiServer()` -- \u0625\u0639\u0627\u062f\u0629 \u062a\u0647\u064a\u0626\u0629 \u0627\u0644\u062e\u0627\u062f\u0645 \u0639\u0646\u062f \u062a\u062d\u062f\u064a\u062b \u0627\u0644\u0643\u0648\u0643\u064a\u0632

---

### 13. `artifacts/api-server/src/routes/translate/processor.ts`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/artifacts/api-server/src/routes/translate/processor.ts`

\u0645\u0644\u062e\u0635 \u0633\u0631\u064a \u0648\u0644\u0627\u0643\u0646 \u0645\u0646 \u0627\u0644\u0643\u0648\u062f \u0627\u0644\u0645\u0641\u0635\u0644 \u0644\u0633\u0628\u0628 \u0627\u0644\u0627\u0637\u0627\u0631

```typescript
const SEGMENT_DURATION = 60;  // \u0637\u0648\u0644 \u0627\u0644\u0645\u0642\u0637\u0639 (\u062b\u0627\u0646\u064a\u0629)
const SEGMENT_STRIDE = 59;    // \u0627\u0644\u062a\u0642\u062f\u0645 \u0628\u064a\u0646 \u0627\u0644\u0645\u0642\u0627\u0637\u0639 (1\u062b \u062a\u062f\u0627\u062e\u0644)
const MIN_ATEMPO = 0.85;      // \u0623\u0628\u0637\u0623 \u0628\u0637\u0621 TTS \u0644\u0625\u0645\u0644\u0627\u0621 \u0635\u0645\u062a
const MAX_ATEMPO = 2.2;       // \u0623\u0642\u0635\u0649 \u0633\u0631\u0639\u0629 TTS

// Steps:
// 1. downloadAudioSegment() -- yt-dlp downloads audio segment
// 2. transcribeWithWhisper() -- Whisper base model transcribes
// 3. translateWithGemini() -- Gemini translates to Arabic
// 4. synthesizeEdgeTTS() -- Edge TTS generates audio at natural rate
// 5. Smart speed calculation -- naturalDuration / speechDuration
// 6. applyAtempo() -- ffmpeg adjusts speed to match video timing
// 7. getAudioDuration() -- ffprobe measures actual output
// 8. updateJob() -- marks job as completed with metadata
```

**\u0627\u0644\u0634\u0631\u062d**: \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0623\u0647\u0645 \u0641\u064a \u0627\u0644\u0645\u0634\u0631\u0648\u0639. \u064a\u062a\u0636\u0645\u0646 \u0645\u062e\u0637\u0637 \u0627\u0644\u0645\u0639\u0627\u0644\u062c\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a (pipeline) \u0644\u0645\u0642\u0627\u0637\u0639 \u0627\u0644\u0641\u064a\u062f\u064a\u0648. \u0627\u0644\u0639\u0645\u0644\u064a\u0627\u062a:
1. **yt-dlp** -- \u062a\u0646\u0632\u064a\u0644 \u0645\u0642\u0637\u0639 \u0635\u0648\u062a\u064a 60\u062b (mp3)
2. **Whisper base** -- \u062a\u062d\u0648\u064a\u0644 \u0625\u0644\u0649 \u0646\u0635 \u0625\u0646\u062c\u0644\u064a\u0632\u064a + \u0645\u062f\u0629 \u0627\u0644\u0643\u0644\u0627\u0645 (speechDuration)
3. **Gemini AI** -- \u062a\u0631\u062c\u0645\u0629 \u0643\u0627\u0645\u0644\u0629 \u0625\u0644\u0649 \u0639\u0631\u0628\u064a \u0628\u062a\u0648\u0642\u064a\u062a\u0627\u062a [HH:MM:SS]
4. **Edge TTS** -- \u062a\u0648\u0644\u064a\u062f \u0627\u0644\u0635\u0648\u062a \u0628\u0627\u0644\u0631\u0648\u0627\u064a\u0629 1.0\u00d7
5. **Smart Speed** -- \u062d\u0633\u0627\u0628 \u0633\u0631\u0639\u0629: requiredSpeed = naturalDuration / speechDuration
6. **ffmpeg atempo** -- \u0636\u0628\u0637 \u0633\u0631\u0639\u0629 \u0627\u0644\u0635\u0648\u062a \u0644\u0644\u062a\u0632\u0627\u0645\u0646 \u0645\u0639 \u0627\u0644\u0641\u064a\u062f\u064a\u0648
7. **\u0645\u0639\u0627\u0644\u062c\u0629 \u0627\u0644\u0648\u0627\u0639\u064a** -- \u062a\u062e\u0632\u064a\u0646 \u0627\u0644\u0645\u0647\u0645\u0629 \u0648\u0639\u0648\u062f\u0629 \u0635\u0648\u062a\u064a\u0629 + videoSlowdown

---

### 14. `artifacts/api-server/gemini_server.py`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/artifacts/api-server/gemini_server.py`

```python
#!/usr/bin/env python3
"""Persistent Gemini translation server"""
import asyncio
from aiohttp import web

PORT = int(os.environ.get("GEMINI_SERVER_PORT", "19999"))
COOKIES_PATH = os.path.join(os.getcwd(), "data", "gemini-cookies.txt")

# Parse cookies: __Secure-1PSID, __Secure-1PSIDTS, __Secure-3PSID

def parse_cookies(path: str) -> dict: ...

async def _create_client():
    from gemini_webapi import GeminiClient
    cookies = parse_cookies(COOKIES_PATH)
    client = GeminiClient(secure_1psid=..., secure_1psidts=...)
    await client.init(timeout=60, auto_close=False, close_delay=3600, auto_refresh=True)
    return client

async def generate_with_retry(prompt: str, max_retries: int = 3) -> str: ...

def clean_response(text: str) -> str: ...
def extract_code_block(text: str) -> str: ...
def strip_timestamps(text: str) -> str: ...

async def handle_transcript(request: web.Request) -> web.Response: ...
async def handle_translate(request: web.Request) -> web.Response: ...
```

**\u0627\u0644\u0634\u0631\u062d**: \u062e\u0627\u062f\u0645 Gemini \u0627\u0644\u062b\u0627\u0628\u062a (Python). \u064a\u062d\u0627\u0641\u0638 \u0639\u0644\u0649 \u0627\u062a\u0635\u0627\u0644 GeminiClient \u0645\u0641\u062a\u0648\u062d \u0628\u064a\u0646 \u0627\u0644\u0637\u0644\u0628\u0627\u062a \u0644\u062a\u062c\u0646\u0628 \u0625\u0639\u0627\u062f\u0629 \u0627\u0644\u062a\u0647\u064a\u0626\u0629 (~25-40s \u0644\u0643\u0644 \u0637\u0644\u0628). \u064a\u0648\u0641\u0631 \u0645\u0633\u0627\u0631\u0627\u062a:
- `POST /translate` -- \u062a\u0631\u062c\u0645\u0629 \u0627\u0644\u0646\u0635 \u0628\u0627\u0633\u062a\u062e\u062f\u0627\u0645 \u0627\u0644\u0628\u0631\u0648\u0645\u062a \u0627\u0644\u062c\u062f\u064a\u062f
- `POST /transcript` -- \u0627\u0633\u062a\u062e\u0631\u0627\u062c \u0646\u0635 \u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0646 \u0627\u0644\u0641\u064a\u062f\u064a\u0648
- `POST /reload` -- \u0625\u0639\u0627\u062f\u0629 \u0627\u0644\u062a\u0647\u064a\u0626\u0629 \u0627\u0644\u0639\u0645\u064a\u0644\u0629
- `GET /health` -- \u0641\u062d\u0635 \u0627\u0644\u0635\u062d\u0629

---

### 15. `artifacts/api-server/tts_server.py`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/artifacts/api-server/tts_server.py`

```python
#!/usr/bin/env python3
"""Persistent TTS server -- Edge TTS + OpenAI.fm"""
import asyncio
import aiohttp
from aiohttp import web
import edge_tts

PORT = int(os.environ.get("TTS_SERVER_PORT", "19998"))
OPENAI_FM_URL = "https://www.openai.fm/api/generate"

async def handle_synthesize(request: web.Request) -> web.Response:
    """Edge TTS synthesis (ar-SA-HamedNeural, etc.)"""
    ...

async def handle_synthesize_openai(request: web.Request) -> web.Response:
    """OpenAI.fm TTS synthesis (alloy, nova, echo, etc.)"""
    ...
```

**\u0627\u0644\u0634\u0631\u062d**: \u062e\u0627\u062f\u0645 TTS \u0627\u0644\u062b\u0627\u0628\u062a (Python). \u064a\u0648\u0641\u0631 \u0635\u0648\u062a\u064a\u0646:
- **Edge TTS** (`/synthesize`) -- \u0628\u0648\u0627\u0633\u0637\u0629 \u0645\u0643\u062a\u0628\u0629 `edge_tts` \u060c \u062a\u0633\u062a\u062e\u062f\u0645 \u0623\u0635\u0648\u0627\u062a Microsoft Edge TTS
- **OpenAI.fm** (`/synthesize-openai`) -- \u0628\u0648\u0627\u0633\u0637\u0629 \u0627\u0644\u0645\u0643\u062a\u0628\u0629 `aiohttp` \u0644\u0644\u0627\u062a\u0635\u0627\u0644 \u0628\u0640 openai.fm (GPT-4o mini TTS)

---

### 16. `artifacts/api-server/transcribe.py`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/artifacts/api-server/transcribe.py`

```python
#!/usr/bin/env python3
"""Transcribe audio with faster-whisper (base model)"""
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
        condition_on_previous_text=True,
        no_speech_threshold=0.4,
        compression_ratio_threshold=2.4,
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
```

**\u0627\u0644\u0634\u0631\u062d**: \u0646\u0635\u064a\u0628 Python \u0627\u0633\u062a\u0645\u062f \u0635\u0648\u062a\u064a\u0627\u064b \u0628\u0648\u0627\u0633\u0637\u0629 faster-whisper. \u064a\u0633\u062a\u062e\u062f\u0645 \u0646\u0645\u0648\u0630\u062c `base` (CPU, int8) \u0644\u0644\u0645\u064a\u0632\u0629 \u0628\u064a\u0646 \u0627\u0644\u062f\u0642\u0629 \u0648\u0627\u0644\u0633\u0631\u0639\u0629. \u0627\u0644\u0645\u062e\u0631\u062c\u0627\u062a:
- `beam_size=5` -- \u0627\u0644\u0628\u062d\u062b \u0639\u0646 \u0623\u0641\u0636\u0644 \u062a\u0631\u062c\u0645\u0629
- `vad_filter=True` -- \u062a\u0635\u0641\u064a\u0629 \u0627\u0644\u0635\u0645\u062a \u0627\u0644\u0641\u0627\u0631\u063a (Voice Activity Detection)
- `no_speech_threshold=0.4` -- \u0639\u062a\u0628\u0629 \u062a\u0635\u0641\u064a\u0629 \u0627\u0644\u0635\u0645\u062a \u0627\u0644\u0641\u0627\u0631\u063a
- \u064a\u0639\u064a\u062f \u0646\u062a\u064a\u062c\u0629 JSON: `{text, speechDuration}`

---

### 17. `artifacts/video-translator/src/main.tsx`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/artifacts/video-translator/src/main.tsx`

```typescript
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
```

**\u0627\u0644\u0634\u0631\u062d**: \u0646\u0642\u0637\u0629 \u062f\u062e\u0648\u0644 React. \u062a\u0633\u062a\u062e\u062f\u0645 `createRoot` \u0645\u0646 `react-dom/client` (React 19) \u0644\u0625\u0646\u0634\u0627\u0621 \u062c\u0630\u0631 \u062a\u0637\u0628\u064a\u0642 App \u0641\u064a \u0627\u0644\u0640 root DOM.

---

### 18. `artifacts/video-translator/src/App.tsx`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/artifacts/video-translator/src/App.tsx`

```typescript
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false },
  },
});

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
```

**\u0627\u0644\u0634\u0631\u062d**: \u0627\u0644\u062a\u0637\u0628\u064a\u0642 \u0627\u0644\u0631\u0626\u064a\u0633\u064a. \u064a\u0648\u0641\u0631:
- `QueryClientProvider` -- \u0625\u062f\u0627\u0631\u0629 \u0630\u0627\u0643\u0631\u0629 React Query (\u0637\u0644\u0628\u0627\u062a API)
- `TooltipProvider` -- \u0645\u0648\u0641\u0631 Radix UI Tooltip
- `WouterRouter` -- \u0645\u062c\u0631\u062f \u0635\u0641\u062d\u0627\u062a \u062e\u0641\u064a\u0641 (wouter) \u0645\u0639 BASE_URL
- `Toaster` -- \u0625\u0634\u0639\u0627\u0631\u0627\u062a toast
- Routes: `/` (Home) + 404 (NotFound)

---

### 19. `artifacts/video-translator/src/hooks/use-youtube-url.ts`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/artifacts/video-translator/src/hooks/use-youtube-url.ts`

```typescript
import { useState, useMemo } from 'react';

export function useYoutubeUrl() {
  const [url, setUrl] = useState('');

  const videoId = useMemo(() => {
    if (!url) return null;
    const match = url.match(
      /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&?\n]+)/
    );
    return match ? match[1] : null;
  }, [url]);

  return { url, setUrl, videoId, isValid: !!videoId };
}
```

**\u0627\u0644\u0634\u0631\u062d**: \u062e\u0637\u0627\u0641 \u0645\u062e\u0635\u0635 \u0644\u0645\u0639\u0627\u0644\u062c\u0629 \u0631\u0627\u0628\u0637 YouTube. \u064a\u0633\u062a\u062e\u0631\u062c `videoId` \u0645\u0646 \u0631\u0627\u0628\u0637 \u0628\u0648\u0627\u0633\u0637\u0629 regex \u064a\u062f\u0639\u0645 \u0635\u064a\u0627\u063a `youtu.be/...` \u0648`youtube.com/watch?v=...` \u0648`youtube.com/embed/...`. \u064a\u0633\u062a\u062e\u062f\u0645 `useMemo` \u0644\u062a\u062e\u0632\u064a\u0646 \u0627\u0644\u0646\u062a\u0627\u0626\u062c.

---

### 20. `artifacts/video-translator/src/components/pipeline-bar.tsx`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/artifacts/video-translator/src/components/pipeline-bar.tsx`

```typescript
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function textToPercent(text: string): number {
  if (!text) return 5;
  if (text.includes('تنزيل') || text.includes('استخراج') || text.includes('⬇️')) return 20;
  if (text.includes('Whisper') || text.includes('تحويل') || text.includes('🎙️')) return 55;
  if (text.includes('ترجمة') || text.includes('🌍')) return 75;
  if (text.includes('توليد') || text.includes('Edge') || text.includes('🔊')) return 90;
  if (text.includes('اكتمل') || text.includes('✅')) return 100;
  return 10;
}

function getIcon(text: string) { ... }

export function PipelineBar({ isVisible, progressText, segmentLabel, done }: PipelineBarProps) {
  const [displayPercent, setDisplayPercent] = useState(0);
  const targetPercent = done ? 100 : textToPercent(progressText);
  // Animate progress bar based on current pipeline stage
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} ...>
          {/* Progress bar with steps: تنزيل الصوت → تحويل لنص → ترجمة → توليد صوت → جاهز! */}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

**\u0627\u0644\u0634\u0631\u062d**: \u0634\u0631\u064a\u0637 \u0627\u0644\u062a\u0642\u062f\u0645 (progress bar) \u0644\u0645\u0631\u0627\u062d\u0644 \u0645\u0639\u0627\u0644\u062c\u0629 \u0627\u0644\u0641\u064a\u062f\u064a\u0648. \u064a\u0631\u062a\u0628 \u0637\u0627\u0628\u0639 `textToPercent` \u0627\u0644\u0646\u0635 \u0627\u0644\u062a\u0642\u062f\u0645\u064a \u0628\u0646\u0633\u0628\u0629 \u0645\u0626\u0648\u064a \u0628\u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a (0%, 20%, 55%, 75%, 90%, 100%). \u064a\u0633\u062a\u062e\u062f\u0645 Framer Motion \u0644\u0644\u062d\u0631\u0643\u0629 \u0627\u0644\u0633\u0627\u062e\u0646\u0629.

---

### 21. `lib/api-spec/openapi.yaml`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/lib/api-spec/openapi.yaml`

```yaml
openapi: 3.1.0
info:
  title: Api
  version: 0.1.0
paths:
  /healthz:        # GET -- health check
  /translate/process:   # POST -- start processing
  /translate/status/{jobId}:  # GET -- job status
  /translate/audio/{jobId}:   # GET -- audio file
  /translate/models:      # GET -- voice list
  /translate/cookies/status:  # GET -- cookie status
  /translate/cookies:         # POST/DELETE -- cookies
components:
  schemas:
    HealthStatus, ProcessVideoRequest, ProcessVideoResponse,
    JobStatusResponse, TtsVoice, TtsModelsResponse,
    CookiesStatusResponse, SaveCookiesRequest,
    SuccessResponse, ErrorResponse
```

**\u0627\u0644\u0634\u0631\u062d**: \u0645\u0639\u0627\u064a\u064a\u0631 API \u0627\u0644\u0631\u064a\u0626\u064a\u0633\u064a\u0629 (contract-first). \u062a\u0639\u0631\u0641 \u062c\u0645\u064a\u0639 \u0627\u0644\u0646\u0642\u0627\u0637 \u0627\u0644\u0646\u0647\u0627\u0626\u064a\u0629 \u0648\u0627\u0644\u0633\u0643\u064a\u0645\u0627\u062a \u0628\u0627\u0633\u062a\u062e\u062f\u0627\u0645 OpenAPI 3.1.0. \u064a\u0633\u062a\u062e\u062f\u0645 Orval \u0644\u062a\u0648\u0644\u064a\u062f React Query hooks \u0648 Zod schemas.

---

### 22. `artifacts/video-translator/src/pages/Home.tsx`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/artifacts/video-translator/src/pages/Home.tsx`

**\u0627\u0644\u0643\u0648\u062f**: \u0645\u0644\u0641 \u0636\u062e\u0645 \u0628\u0627\u0644\u063a (1451 \u0633\u0637\u0631) \u2014 \u064a\u062d\u062a\u0648\u064a \u0639\u0644\u0649:
- \u0625\u062f\u0627\u0631\u0629 \u062d\u0627\u0644\u0629 \u0627\u0644\u0641\u064a\u062f\u064a\u0648 \u0648\u0627\u0644\u0635\u0648\u062a \u0627\u0644\u0645\u0632\u0627\u0645\u0646
- \u062a\u062d\u0645\u064a\u0644 \u0648\u062a\u0634\u063a\u064a\u0644 \u0627\u0644\u0635\u0648\u062a \u0627\u0644\u0639\u0631\u0628\u064a (dual audio elements)
- \u0636\u0628\u0637 \u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629 \u0630\u0643\u064a\u0629 (Smart Sync)
- \u0639\u0631\u0636 \u0627\u0644\u062a\u0631\u062c\u0645\u0629 \u0628\u0633\u0637\u0631 \u0648\u0627\u062d\u062f (single subtitle line)
- \u0627\u0644\u0635\u064a\u062d \u064a\u0645\u0646\u062d \u0644\u0644\u0645\u0634\u0627\u0647\u062f (seek video + audio)
- \u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629 \u0627\u0644\u062a\u0644\u0642\u0627\u0626\u064a\u0629 (auto sync drift correction)
- \u0625\u062f\u0627\u0631\u0629 \u0643\u0648\u0643\u064a\u0632 Gemini/YouTube

**\u0627\u0644\u0634\u0631\u062d**: \u0627\u0644\u0635\u0641\u062d\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629. \u0627\u0644\u0623\u0643\u062b\u0631 \u0623\u0647\u0645\u064a\u0629 \u0641\u064a \u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0645\u0646 \u062d\u064a\u062b \u0627\u0644\u062a\u0646\u0633\u064a\u0642 \u0627\u0644\u0635\u0648\u062a\u064a \u0645\u0639 \u0627\u0644\u0641\u064a\u062f\u064a\u0648.

---

### 23. `artifacts/api-server/build.mjs`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/artifacts/api-server/build.mjs`

**\u0627\u0644\u0643\u0648\u062f**: \u0645\u0644\u0641 \u0628\u0646\u0627\u0621 esbuild. \u064a\u062c\u0645\u0639 TypeScript \u0625\u0644\u0649 CJS bundle.

**\u0627\u0644\u0634\u0631\u062d**: \u0623\u062f\u0627\u0629 \u0628\u0646\u0627\u0621 \u0627\u0644\u062e\u0627\u062f\u0645. \u062a\u0633\u062a\u062e\u062f\u0645 esbuild \u0644\u0644\u062a\u062c\u0645\u064a\u0639 \u0627\u0644\u0633\u0631\u064a\u0639 \u0645\u0639 source maps.

---

### 24. `artifacts/video-translator/vite.config.ts`
**\u0627\u0644\u0645\u0633\u0627\u0631**: `/home/runner/workspace/artifacts/video-translator/vite.config.ts`

**\u0627\u0644\u0643\u0648\u062f**: \u0625\u0639\u062f\u0627\u062f\u0627\u062a Vite \u0644\u0644\u0648\u0627\u062c\u0647\u0629. \u064a\u0637\u0644\u0628 `PORT` \u0648`BASE_PATH` \u0645\u0646 \u0645\u062a\u063a\u064a\u0631\u0627\u062a \u0627\u0644\u0628\u064a\u0626\u0629. \u064a\u0633\u062a\u062e\u062f\u0645 plugins: @vitejs/plugin-react, @tailwindcss/vite, runtime-error-overlay, cartographer (Replit).

**\u0627\u0644\u0634\u0631\u062d**: \u0627\u0644\u0625\u0639\u062f\u0627\u062f\u0627\u062a \u0627\u0644\u062a\u0637\u0628\u064a\u0642\u064a\u0629 \u0644\u0644\u0648\u0627\u062c\u0647\u0629 \u0627\u0644\u0623\u0645\u0627\u0645\u064a\u0629.

---

## \u0627\u0644\u0633\u0631\u0639\u0629 \u0627\u0644\u0630\u0643\u064a\u0629 (Smart Speed)

\u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u064a\u0633\u062a\u062e\u062f\u0645 \u062d\u0633\u0627\u0628\u0627\u062a \u0631\u064a\u0627\u0636\u064a\u0629 \u0644\u0636\u0628\u0637 \u062a\u0632\u0627\u0645\u0646 \u0627\u0644\u0635\u0648\u062a \u0627\u0644\u0639\u0631\u0628\u064a \u0645\u0639 \u0627\u0644\u0641\u064a\u062f\u064a\u0648:

```
speechDuration = 59s (\u0645\u062f\u0629 \u0627\u0644\u0643\u0644\u0627\u0645 \u0627\u0644\u062d\u0642\u064a\u0642\u064a\u0629 \u0645\u0646 Whisper)
naturalDuration = 120s (\u0645\u062f\u0629 TTS \u0628\u0627\u0644\u0631\u0648\u0627\u064a\u0629 1.0x)

requiredSpeed = naturalDuration / speechDuration = 120/59 = 2.036
ttsSpeed = clamp(requiredSpeed, MIN=0.85, MAX=2.2) = 2.2
adjustedDuration = naturalDuration / ttsSpeed = 120/2.2 = 54.5s
videoSlowdown = speechDuration / adjustedDuration = 59/54.5 = 1.08 (\u0633\u0631\u0639\u0629 \u0627\u0644\u0641\u064a\u062f\u064a\u0648 1.08x -- \u064a\u0648\u062a\u064a\u0648\u0628 \u062a\u0642\u0631\u064a\u0628\u064b\u0627 \u0625\u0644\u0649 1.0x)
```

---

## \u0627\u0644\u0645\u0645\u064a\u0632\u0627\u062a \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629

1. **\u0645\u0639\u0627\u0644\u062c\u0629 \u063a\u064a\u0631 \u0645\u062a\u0632\u0627\u0645\u0646\u0629** -- \u0643\u0644 \u0645\u0642\u0637\u0639 \u064a\u062a\u0645 \u0641\u064a \u062e\u0644\u0641\u064a\u0629 \u0645\u0633\u062a\u0642\u0644\u0629
2. **\u062a\u0632\u0627\u0645\u0646 \u0635\u0648\u062a\u064a \u0630\u0643\u064a** -- \u0633\u0631\u0639\u0629 \u0627\u0644\u0641\u064a\u062f\u064a\u0648 \u0648\u0627\u0644\u0635\u0648\u062a \u062a\u062a\u0636\u0628\u0637 \u062a\u0644\u0642\u0627\u0626\u064a\u0627\u064b
3. **\u062a\u0634\u063a\u064a\u0644 \u0628\u062f\u0648\u0646 \u0641\u062a\u0631\u0629** (gapless) -- \u0627\u0644\u0635\u0648\u062a \u064a\u0646\u062a\u0642\u0644 \u0628\u0633\u0644\u0627\u0633\u0629 \u0628\u064a\u0646 \u0627\u0644\u0645\u0642\u0627\u0637\u0639
4. **\u062a\u0631\u062c\u0645\u0629 \u0643\u0627\u0645\u0644\u0629** -- \u0643\u0644 \u0643\u0644\u0645\u0629 \u062a\u062a\u0631\u062c\u0645 \u0628\u062f\u0648\u0646 \u062d\u0630\u0641
5. **\u0636\u0628\u0637 \u0645\u0627\u0646\u0648\u064a** -- \u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645 \u064a\u0645\u0643\u0646 \u062a\u0639\u062f\u064a\u0644 \u0627\u0644\u062a\u0632\u0627\u0645\u0646 \u0628\u064a\u062f\u064a\u0627\u064b

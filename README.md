# AI Study Assistant

A polished, AI-powered study companion. Understand difficult topics, get help from a
tutor, test yourself with quizzes, review your mistakes, turn notes into revision
material, and plan your studying — all in one calm, focused workspace.

## Live Demo

[ai-study-assistant-beta-seven.vercel.app](https://ai-study-assistant-beta-seven.vercel.app/)

## Features

- **Learn** — clear, structured explanations (overview, key concepts, worked example,
  common mistakes, quick check) for any topic at three difficulty levels
- **AI Tutor** — streaming chat that stays on topic, with suggested prompts
- **Quiz** — one-at-a-time multiple choice with scoring, percentage, and a mistake
  review that re-explain wrong answers and offer practice questions
- **Flashcards** — auto-generated revision decks with reveal and Previous/Next
- **Summarizer** — paste notes and get a summary, key points, and important terms
- **Study Plan** — realistic day-by-day plan sized to your available time
- Landing page and dashboard hub with topic-based navigation between tools
- Loading, error, and empty states for every feature, plus retry handling

## Tech Stack

Next.js 16 · React 19 · JavaScript · App Router · Tailwind CSS · Vercel AI SDK ·
OpenRouter · Zod · lucide-react

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Landing page |
| `/dashboard` | Study hub with topic input |
| `/learn` | Topic explanations |
| `/tutor` | Streaming AI tutor |
| `/quiz` | Quiz with scoring and mistake review |
| `/flashcards` | Flashcard decks |
| `/summarize` | Notes → revision material |
| `/plan` | Study plans |
| `/api/learn` | Structured topic explanation |
| `/api/quiz` | Structured quiz generation |
| `/api/practice` | Single practice question (mistake review) |
| `/api/flashcards` | Structured flashcard deck |
| `/api/summarize` | Structured note summarization |
| `/api/plan` | Structured study plan |
| `/api/tutor` | Streaming AI chat endpoint |

## Architecture

- **Server Components** — landing page (`app/page.js`) and the workspace shell
  (`app/(study)/layout.js`)
- **Client Components** — all study tool pages and UI components (`components/`)
- **AI layer** — `lib/ai/provider.js` configures the OpenRouter provider and model;
  `lib/ai/schemas.js` defines Zod validation; `lib/ai/structured.js` handles
  reliable structured generation; feature generators live in `lib/ai/`
- **API routes** — `app/api/*` validate input server-side, call the AI layer, and
  return friendly errors
- **Client helpers** — `lib/client.js` (fetch + streaming reader), `lib/useQueryParams.js`,
  `lib/cn.js`, `lib/id.js`

## Project Structure

```
app/
├── (study)/
│   ├── dashboard/page.js
│   ├── flashcards/page.js
│   ├── learn/page.js
│   ├── plan/page.js
│   ├── quiz/page.js
│   ├── summarize/page.js
│   ├── tutor/page.js
│   └── layout.js
├── api/
│   ├── flashcards/route.js
│   ├── learn/route.js
│   ├── plan/route.js
│   ├── practice/route.js
│   ├── quiz/route.js
│   ├── summarize/route.js
│   └── tutor/route.js
├── globals.css
├── icon.svg
├── layout.js
└── page.js

components/
├── marketing/SiteHeader.jsx
├── states/EmptyState.jsx
├── states/ErrorState.jsx
├── states/LoadingState.jsx
├── study/ChatMessage.jsx
├── study/FeatureCard.jsx
├── study/QuizQuestion.jsx
├── study/QuizResults.jsx
├── ui/Button.jsx
├── ui/Card.jsx
├── ui/CodeBlock.jsx
├── ui/Field.jsx
└── ui/PageHeader.jsx

lib/
├── ai/
│   ├── flashcards.js
│   ├── learn.js
│   ├── plan.js
│   ├── provider.js
│   ├── quiz.js
│   ├── schemas.js
│   ├── structured.js
│   └── summarize.js
├── client.js
├── cn.js
├── id.js
└── useQueryParams.js
```

## Design System

Deliberately not a generic AI aesthetic — a calm, academic look with warm tones and a
forest green accent (no purple gradients).

- **Colors:** cream `#F6F2E9` · paper `#FFFDF8` · ink `#26241F` · ink-muted `#6C6659`
  · forest `#1E5C4C` · forest-dark `#174A3E` · accent `#B9791F` · line `#E6E0D2`
- **Typography:** Newsreader (serif display for headings), Geist Sans (body)
- **Accessibility:** semantic HTML, labeled form controls, visible focus rings,
  responsive sidebar (drawer on mobile), reduced-motion support

## AI layer

The app uses the Vercel AI SDK with OpenRouter. All structured outputs (learn, quiz,
flashcards, summary, plan, practice) are validated with Zod.

Structured generation is handled by `lib/ai/structured.js` rather than the SDK's
native `generateObject` because many free-tier models don't reliably support
structured output. It asks the model for JSON, parses and validates it with Zod, and
retries with repair feedback if the shape is wrong. When a model rejects the JSON
response format, it automatically falls back to plain generation.

The tutor streams replies through `streamText` for a fast, responsive chat
experience, and the API key is stored in the `OPENROUTER_API_KEY` environment
variable and is never exposed to the client.

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Create a `.env.local` file:

```
OPENROUTER_API_KEY=your_key_here
AI_MODEL=google/gemma-4-26b-a4b-it:free
```

- `OPENROUTER_API_KEY` — required. Get one from [openrouter.ai](https://openrouter.ai).
  It is only ever used on the server and never exposed to the browser.
- `AI_MODEL` — optional. Any model id accepted by OpenRouter. Defaults to
  `openai/gpt-4o-mini` (fast but costs credits); free option
  `google/gemma-4-26b-a4b-it:free` (free but slower).

## Production Build

```bash
npm run build
npm start
```

## Verification

`npm run build` and `npm run lint` both pass with no errors.

Manually tested:

- Landing page, dashboard, and navigation between tools
- Learn, quiz (scoring, percentage, mistake review), flashcards, summarizer, study plan
- Streaming tutor responses and error handling
- Loading, error, and empty states; retry flows
- Responsive layouts and mobile navigation
- All pages and API routes return expected responses

## Deployment

The project is Vercel-compatible. No database or accounts are required.

1. Push this repo to GitHub.
2. In the [Vercel dashboard](https://vercel.com/new), click **Add New → Project** and import the repo.
3. Add `OPENROUTER_API_KEY` (and optionally `AI_MODEL`) under **Settings → Environment Variables**, then redeploy.

## How AI Helped

AI assisted with planning, the design system, App Router structure, the AI
integration layer, structured output handling, streaming chat, responsive design,
API validation, and code/build verification. All output was reviewed and
live-tested before being accepted — AI was used as a coding partner, not a
replacement for review.

## Manual Improvements and Corrections

- Worked around free-tier models that fail native structured output with a
  Zod-validated JSON pipeline and repair retries
- Switched to a fast paid model, then to a free model once credits ran out
- Surfaced streaming failures as visible errors instead of silent hangs
- Applied a warm academic design system and responsive layouts
- Kept the API key server-side only and git-ignored

## Project Status

Complete and deployed on Vercel.
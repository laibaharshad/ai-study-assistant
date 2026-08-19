# AI Study Assistant

A polished, AI-powered study companion. Understand difficult topics, ask a tutor,
test yourself with quizzes, review your mistakes, and turn notes into revision
material — all in one calm, focused workspace.

Built with Next.js (App Router), React, Tailwind CSS, the Vercel AI SDK,
and OpenRouter.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Create a `.env.local` file with your credentials:

```
OPENROUTER_API_KEY=your_key_here
AI_MODEL=openai/gpt-4o-mini
```

- `OPENROUTER_API_KEY` — required. Get one from [openrouter.ai](https://openrouter.ai).
  It is only ever used on the server and never exposed to the browser.
- `AI_MODEL` — optional. Any model id accepted by OpenRouter. Defaults to
  `openai/gpt-4o-mini`.

## Scripts

```bash
npm run dev       # start the dev server
npm run build     # production build
npm run start     # run the production build
npm run lint      # run ESLint
```

## Deployment

The project is Vercel-compatible. No database or accounts are required.

### Deploying to Vercel

1. Push this repo to GitHub.
2. In the [Vercel dashboard](https://vercel.com/new), click **Add New → Project** and import the repo.
3. Before deploying, add the environment variables:

   - `OPENROUTER_API_KEY` — required. Get one from [openrouter.ai](https://openrouter.ai).
     It is only ever used on the server and never exposed to the browser.
   - `AI_MODEL` — optional. Any model id accepted by OpenRouter. Defaults to
     `openai/gpt-4o-mini`. For a free option, use something like
     `google/gemma-4-26b-a4b-it:free`.

   Set these in **Settings → Environment Variables** (or run
   `vercel env add OPENROUTER_API_KEY`), then redeploy.

   > Note: your local `.env.local` is git-ignored and is never uploaded — the
   > key must be added in Vercel separately.

4. Deploy. The default settings are enough; Next.js auto-detects the build.
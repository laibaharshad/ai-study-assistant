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

The project is Vercel-compatible. Set `OPENROUTER_API_KEY` (and optionally
`AI_MODEL`) as environment variables in your hosting provider. No database or
accounts are required.
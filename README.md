# Trivia Challenge

A modern, responsive movie trivia quiz built with **Next.js**, **React**, **TypeScript** and **Tailwind CSS**.

- Questions come live from the [Open Trivia DB](https://opentdb.com) (category 11, Entertainment: Film): 50 are fetched per game and 5 picked at random
- Each question has 4 shuffled options (one correct), with HTML entities decoded to plain text
- Instant CORRECT / WRONG feedback — correct answer in green, wrong pick in red
- One answer per question; score only increases on correct answers
- Progress bar, "Question X of 5" and a live score
- Results screen with a personalised message and **Play Again** (fetches fresh questions and fully resets)
- Works on desktop, tablet and mobile

## Project structure

```
src/
  app/            layout, page and global styles
  components/
    Quiz.tsx          quiz state (current question, selection, score)
    QuizHeader.tsx    title + score
    ProgressBar.tsx   progress indicator
    QuestionCard.tsx  question, answers and feedback
    AnswerButton.tsx  a single answer option
    QuizResults.tsx   final score, message, Play Again
    QuizStatus.tsx    loading / error state
  lib/
    triviaApi.ts      fetch, validate, pick and format questions
    decodeHtml.ts     HTML entity decoding
    shuffle.ts        Fisher–Yates shuffle
  types/
    opentdb.ts        Open Trivia DB API response types
    quiz.ts           question type used by the UI
```

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build && npm start
```

## Deploy

The project deploys to Vercel with zero configuration (framework preset: Next.js).

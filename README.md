# Trivia Challenge

A modern, responsive General Knowledge trivia quiz built with **Next.js**, **React**, **TypeScript** and **Tailwind CSS**.

- 5 multiple-choice questions, 4 options each, one correct answer
- Instant CORRECT / WRONG feedback — correct answer in green, wrong pick in red
- One answer per question; score only increases on correct answers
- Progress bar, "Question X of 5" and a live score
- Results screen with a personalised message and **Play Again** (full reset)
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
  data/questions.ts   the quiz questions
  types/quiz.ts       shared types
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

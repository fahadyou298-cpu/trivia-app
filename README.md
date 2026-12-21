# Trivia Challenge

A modern, responsive trivia quiz built with **Next.js**, **React**, **TypeScript** and **Tailwind CSS**.

## Features

- **Start screen**: choose the question source, a category, a difficulty (Easy / Medium / Hard) and 5, 10 or 15 questions
- **Two question sources**
  - **Live Questions** come from [Open Trivia DB](https://opentdb.com): the 24 categories are loaded from the API and the URL is built from `amount`, `category`, `difficulty` and `type=multiple`
  - **My Questions** is a built-in bank of 140 questions in 5 categories, covering every difficulty
- **Offline backup**: if Open Trivia DB can't be reached, the app switches to My Questions with the same settings and tells the player
- **No repeats**: questions are tracked for the browser session (by normalized text), together with an Open Trivia DB session token. When a selection is used up, the player is told and offered alternatives
- **Not enough questions?** The app explains how many exist and offers other difficulties, a shorter quiz, or a way back to the start screen
- 4 shuffled answers per question, HTML entities decoded, category, difficulty and source shown on every question
- Instant CORRECT / WRONG feedback (green / red), one answer per question, live score and progress bar
- Results screen with a personalised message, **Play Again** (fresh questions, same settings) and **Return to Start Screen**

## Project structure

```
src/
  app/                    layout, page, global styles
  components/
    Quiz.tsx              game flow: start → loading → playing → results
    StartScreen.tsx       settings form
    SourceSelector.tsx    Live Questions / My Questions
    CategorySelector.tsx  category dropdown
    DifficultySelector.tsx
    QuestionCountSelector.tsx
    QuestionCard.tsx      question, answers, feedback
    AnswerButton.tsx      a single answer
    ProgressBar.tsx
    QuizHeader.tsx        title + score
    QuizResults.tsx       final score, Play Again, Return to Start
    QuizProblemView.tsx   not enough / used up / unavailable messages
    BackupNotification.tsx
    QuizStatus.tsx        loading / message layout
    ui/                   Button, OptionGroup, Badges
  data/localQuestions.ts  the "My Questions" bank
  lib/
    opentdb.ts            Open Trivia DB: categories, counts, token, questions
    localBank.ts          picking questions from the local bank
    quizLoader.ts         source selection + offline fallback
    questionHistory.ts    session "already seen" tracking
    questionFormat.ts     validation, decoding, shuffling answers
    alternatives.ts       suggestions when a selection can't be played
  types/                  quiz and Open Trivia DB types
```

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

Pushing to `main` deploys automatically to Vercel (framework preset: Next.js).

"use client";

import { useState } from "react";
import type { Question } from "@/types/quiz";
import QuizHeader from "./QuizHeader";
import ProgressBar from "./ProgressBar";
import QuestionCard from "./QuestionCard";
import QuizResults from "./QuizResults";

interface QuizProps {
  title: string;
  category: string;
  questions: Question[];
}

export default function Quiz({ title, category, questions }: QuizProps) {
  const total = questions.length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[currentIndex];
  const answered = selectedIndex !== null;
  const isLast = currentIndex === total - 1;
  // Progress counts questions that have been answered.
  const completed = finished ? total : currentIndex + (answered ? 1 : 0);

  function handleAnswer(index: number) {
    if (answered) return; // only one answer per question
    setSelectedIndex(index);
    if (index === question.correctIndex) {
      setScore((s) => s + 1);
    }
  }

  function handleNext() {
    if (!answered) return;
    if (isLast) {
      setFinished(true);
      return;
    }
    setCurrentIndex((i) => i + 1);
    setSelectedIndex(null);
  }

  function handlePlayAgain() {
    setCurrentIndex(0);
    setSelectedIndex(null);
    setScore(0);
    setFinished(false);
  }

  return (
    <div className="w-full max-w-2xl rounded-3xl border border-white/10 bg-slate-900/60 p-5 shadow-2xl shadow-violet-950/50 backdrop-blur-xl sm:p-8">
      <QuizHeader title={title} category={category} score={score} total={total} />

      <div className="mt-5">
        <ProgressBar current={completed} total={total} />
      </div>

      <div className="mt-7">
        {finished ? (
          <QuizResults score={score} total={total} onPlayAgain={handlePlayAgain} />
        ) : (
          <>
            <QuestionCard
              key={question.id}
              question={question}
              questionNumber={currentIndex + 1}
              total={total}
              selectedIndex={selectedIndex}
              onAnswer={handleAnswer}
            />
            <div className="mt-2 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                disabled={!answered}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 font-semibold text-white shadow-lg shadow-violet-900/40 transition-all hover:-translate-y-0.5 hover:shadow-violet-700/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none max-sm:w-full max-sm:justify-center"
              >
                {isLast ? "See Results" : "Next Question"}
                <span aria-hidden>→</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

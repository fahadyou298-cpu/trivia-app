"use client";

import { useEffect, useRef, useState } from "react";
import type { Question } from "@/types/quiz";
import { fetchQuizQuestions } from "@/lib/triviaApi";
import QuizHeader from "./QuizHeader";
import ProgressBar from "./ProgressBar";
import QuestionCard from "./QuestionCard";
import QuizResults from "./QuizResults";
import QuizStatus from "./QuizStatus";

const QUESTIONS_PER_GAME = 5;

type Status = "loading" | "error" | "playing" | "finished";

interface QuizProps {
  title: string;
  category: string;
}

export default function Quiz({ title, category }: QuizProps) {
  const total = QUESTIONS_PER_GAME;
  const [status, setStatus] = useState<Status>("loading");
  const [error, setError] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  // Ensures only the latest request updates state (e.g. after a quick Play Again).
  const requestId = useRef(0);
  const started = useRef(false);

  /** Fetches a fresh set of questions; the caller resets the game state first. */
  function loadQuestions() {
    const id = ++requestId.current;
    fetchQuizQuestions(QUESTIONS_PER_GAME)
      .then((fresh) => {
        if (id !== requestId.current) return;
        setQuestions(fresh);
        setStatus("playing");
      })
      .catch((err: unknown) => {
        if (id !== requestId.current) return;
        setError(err instanceof Error ? err.message : "Could not load questions.");
        setStatus("error");
      });
  }

  function startNewGame() {
    setStatus("loading");
    setError("");
    setQuestions([]);
    setCurrentIndex(0);
    setSelectedIndex(null);
    setScore(0);
    loadQuestions();
  }

  useEffect(() => {
    // Guard so React Strict Mode's double effect doesn't hit the rate-limited API twice.
    if (started.current) return;
    started.current = true;
    loadQuestions();
  }, []);

  const question = questions[currentIndex];
  const answered = selectedIndex !== null;
  const isLast = currentIndex === total - 1;
  // Progress counts questions that have been answered.
  const completed = status === "finished" ? total : status === "playing" ? currentIndex + (answered ? 1 : 0) : 0;

  function handleAnswer(index: number) {
    if (answered || !question) return; // only one answer per question
    setSelectedIndex(index);
    if (index === question.correctIndex) {
      setScore((s) => s + 1);
    }
  }

  function handleNext() {
    if (!answered) return;
    if (isLast) {
      setStatus("finished");
      return;
    }
    setCurrentIndex((i) => i + 1);
    setSelectedIndex(null);
  }

  return (
    <div className="w-full max-w-2xl rounded-3xl border border-white/10 bg-slate-900/60 p-5 shadow-2xl shadow-violet-950/50 backdrop-blur-xl sm:p-8">
      <QuizHeader title={title} category={category} score={score} total={total} />

      <div className="mt-5">
        <ProgressBar current={completed} total={total} />
      </div>

      <div className="mt-7">
        {status === "loading" && <QuizStatus variant="loading" message="Loading fresh film questions…" />}

        {status === "error" && <QuizStatus variant="error" message={error} onRetry={startNewGame} />}

        {status === "finished" && <QuizResults score={score} total={total} onPlayAgain={startNewGame} />}

        {status === "playing" && question && (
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

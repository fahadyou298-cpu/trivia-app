"use client";

import { useEffect, useRef, useState } from "react";
import type { Category, Question, QuizProblem, QuizSettings } from "@/types/quiz";
import { getCategoryName, OPEN_TDB_CATEGORIES } from "@/lib/categories";
import { fetchCategories } from "@/lib/opentdb";
import { loadQuiz } from "@/lib/quizLoader";
import { QuizProblemError } from "@/lib/quizErrors";
import { clearQuestionHistory, markQuestionSeen } from "@/lib/questionHistory";
import QuizHeader from "./QuizHeader";
import ProgressBar from "./ProgressBar";
import QuestionCard from "./QuestionCard";
import QuizResults from "./QuizResults";
import QuizStatus from "./QuizStatus";
import QuizProblemView from "./QuizProblemView";
import StartScreen from "./StartScreen";
import BackupNotification from "./BackupNotification";
import { SOURCE_LABELS } from "./SourceSelector";
import Button from "./ui/Button";

type Phase = "start" | "loading" | "playing" | "finished" | "problem";

interface QuizProps {
  title: string;
}

export default function Quiz({ title }: QuizProps) {
  const [phase, setPhase] = useState<Phase>("start");
  const [categories, setCategories] = useState<Category[]>(OPEN_TDB_CATEGORIES);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [settings, setSettings] = useState<QuizSettings | null>(null);
  const [problem, setProblem] = useState<QuizProblem | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [usedBackup, setUsedBackup] = useState(false);

  // Ensures only the latest request updates state (e.g. after a quick Play Again).
  const requestId = useRef(0);

  useEffect(() => {
    let active = true;
    fetchCategories().then((list) => {
      if (!active) return;
      setCategories(list);
      setCategoriesLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  function startGame(next: QuizSettings) {
    const id = ++requestId.current;
    setSettings(next);
    setPhase("loading");
    setProblem(null);
    setQuestions([]);
    setCurrentIndex(0);
    setSelectedIndex(null);
    setScore(0);
    setUsedBackup(false);

    loadQuiz(next)
      .then((loaded) => {
        if (id !== requestId.current) return;
        setQuestions(loaded.questions);
        setUsedBackup(loaded.usedBackup);
        setPhase("playing");
      })
      .catch((err: unknown) => {
        if (id !== requestId.current) return;
        setProblem(
          err instanceof QuizProblemError
            ? err.problem
            : { kind: "error", settings: next, message: "Could not load questions. Please try again." },
        );
        setPhase("problem");
      });
  }

  function backToStart() {
    requestId.current++; // ignore any request still in flight
    setPhase("start");
    setScore(0);
  }

  const total = settings?.amount ?? 0;
  const question = questions[currentIndex];

  // Record each question as soon as it is shown, so it is never repeated this session.
  useEffect(() => {
    if (phase === "playing" && question) markQuestionSeen(question.id, question.category, question.difficulty);
  }, [phase, question]);
  const answered = selectedIndex !== null;
  const isLast = currentIndex === questions.length - 1;
  const completed = phase === "finished" ? total : phase === "playing" ? currentIndex + (answered ? 1 : 0) : 0;
  const inGame = phase === "playing" || phase === "finished";

  function handleAnswer(index: number) {
    if (answered || !question) return; // only one answer per question
    setSelectedIndex(index);
    if (index === question.correctIndex) setScore((s) => s + 1);
  }

  function handleNext() {
    if (!answered) return;
    if (isLast) {
      setPhase("finished");
      return;
    }
    setCurrentIndex((i) => i + 1);
    setSelectedIndex(null);
  }

  const categoryName = settings ? getCategoryName(settings.categoryId, categories) : "";
  const subtitle = phase === "start" || !settings ? "Choose your challenge" : categoryName;
  const sourceLabel = usedBackup ? "Backup questions" : settings ? SOURCE_LABELS[settings.source] : "";
  const difficultyLabel = settings ? settings.difficulty[0].toUpperCase() + settings.difficulty.slice(1) : "";

  return (
    <div className="w-full max-w-2xl rounded-3xl border border-white/10 bg-slate-900/60 p-5 shadow-2xl shadow-violet-950/50 backdrop-blur-xl sm:p-8">
      <QuizHeader title={title} subtitle={subtitle} score={inGame ? score : undefined} total={inGame ? total : undefined} />

      {inGame && usedBackup && settings && (
        <BackupNotification categoryName={categoryName} />
      )}

      {inGame && (
        <div className="mt-5">
          <ProgressBar current={completed} total={total || 1} />
        </div>
      )}

      <div className="mt-7">
        {phase === "start" && (
          <StartScreen
            categories={categories}
            categoriesLoading={categoriesLoading}
            initialSettings={settings}
            onStart={startGame}
          />
        )}

        {phase === "loading" && (
          <QuizStatus
            variant="loading"
            message={settings?.source === "local" ? "Shuffling your questions…" : "Loading fresh questions from Open Trivia DB…"}
          />
        )}

        {phase === "problem" && problem && (
          <QuizProblemView
            problem={problem}
            categories={categories}
            onTry={startGame}
            onBackToStart={backToStart}
            onResetHistory={() => {
              clearQuestionHistory();
              startGame(problem.settings);
            }}
          />
        )}

        {phase === "finished" && settings && (
          <QuizResults
            score={score}
            total={total}
            summary={`${categoryName} · ${difficultyLabel} · ${sourceLabel}`}
            onPlayAgain={() => startGame(settings)}
            onBackToStart={backToStart}
          />
        )}

        {phase === "playing" && question && (
          <>
            <QuestionCard
              key={question.id}
              question={question}
              questionNumber={currentIndex + 1}
              total={total}
              selectedIndex={selectedIndex}
              onAnswer={handleAnswer}
              sourceLabel={sourceLabel}
              isBackup={usedBackup}
            />
            <div className="mt-2 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button variant="secondary" onClick={backToStart} className="text-sm">
                ← Quit to start
              </Button>
              <Button onClick={handleNext} disabled={!answered} fullWidthOnMobile>
                {isLast ? "See Results" : "Next Question"} <span aria-hidden>→</span>
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

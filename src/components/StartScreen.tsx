"use client";

import { useState } from "react";
import type { Category, Difficulty, QuestionCount, QuizSettings } from "@/types/quiz";
import CategorySelector from "./CategorySelector";
import DifficultySelector from "./DifficultySelector";
import QuestionCountSelector from "./QuestionCountSelector";
import Button from "./ui/Button";

interface StartScreenProps {
  categories: Category[];
  categoriesLoading: boolean;
  /** Previous settings, so returning to the start screen keeps the player's choices. */
  initialSettings: QuizSettings | null;
  onStart: (settings: QuizSettings) => void;
}

export default function StartScreen({ categories, categoriesLoading, initialSettings, onStart }: StartScreenProps) {
  const [categoryId, setCategoryId] = useState<number | null>(initialSettings?.categoryId ?? null);
  const [difficulty, setDifficulty] = useState<Difficulty | null>(initialSettings?.difficulty ?? null);

  const [amount, setAmount] = useState<QuestionCount | null>(initialSettings?.amount ?? null);

  const ready = categoryId !== null && difficulty !== null && amount !== null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!ready) return;
    onStart({ source: "live", categoryId, difficulty, amount });
  }

  return (
    <form onSubmit={handleSubmit} className="animate-fade-up space-y-6" data-testid="start-screen">
      <div>
        <h2 className="text-xl font-semibold sm:text-2xl">Set up your challenge</h2>
        <p className="mt-1 text-sm text-slate-400">Pick a category, difficulty and number of questions, then start the quiz.</p>
      </div>

      <CategorySelector
        categories={categories}
        value={categoryId}
        onChange={setCategoryId}
        loading={categoriesLoading}
      />
      <DifficultySelector value={difficulty} onChange={setDifficulty} />
      <QuestionCountSelector value={amount} onChange={setAmount} />

      <div className="flex flex-col items-stretch gap-2 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500" aria-live="polite">
          {ready ? "All set — good luck!" : "Choose a category, difficulty and number of questions to begin."}
        </p>
        <Button type="submit" disabled={!ready} fullWidthOnMobile>
          Start Quiz <span aria-hidden>→</span>
        </Button>
      </div>
    </form>
  );
}

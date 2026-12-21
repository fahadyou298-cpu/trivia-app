"use client";

import { useMemo, useState } from "react";
import type { Category, Difficulty, QuestionCount, QuestionSource, QuizSettings } from "@/types/quiz";
import { getLocalCategories, getLocalCounts } from "@/lib/localBank";
import CategorySelector from "./CategorySelector";
import DifficultySelector from "./DifficultySelector";
import QuestionCountSelector from "./QuestionCountSelector";
import SourceSelector from "./SourceSelector";
import Button from "./ui/Button";

interface StartScreenProps {
  /** Live categories from Open Trivia DB. */
  categories: Category[];
  categoriesLoading: boolean;
  /** Previous settings, so returning to the start screen keeps the player's choices. */
  initialSettings: QuizSettings | null;
  onStart: (settings: QuizSettings) => void;
}

export default function StartScreen({ categories, categoriesLoading, initialSettings, onStart }: StartScreenProps) {
  const [source, setSource] = useState<QuestionSource>(initialSettings?.source ?? "live");
  const [categoryId, setCategoryId] = useState<number | null>(initialSettings?.categoryId ?? null);
  const [difficulty, setDifficulty] = useState<Difficulty | null>(initialSettings?.difficulty ?? null);
  const [amount, setAmount] = useState<QuestionCount | null>(initialSettings?.amount ?? null);

  const localCategories = useMemo(() => getLocalCategories(), []);
  const visibleCategories = source === "local" ? localCategories : categories;
  // A category chosen for one source may not exist in the other.
  const selectedCategory = visibleCategories.some((c) => c.id === categoryId) ? categoryId : null;

  const ready = selectedCategory !== null && difficulty !== null && amount !== null;
  const localCounts = source === "local" && selectedCategory !== null ? getLocalCounts(selectedCategory) : null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!ready) return;
    onStart({ source, categoryId: selectedCategory, difficulty, amount });
  }

  return (
    <form onSubmit={handleSubmit} className="animate-fade-up space-y-6" data-testid="start-screen">
      <div>
        <h2 className="text-xl font-semibold sm:text-2xl">Set up your challenge</h2>
        <p className="mt-1 text-sm text-slate-400">Choose where questions come from, then pick a category, difficulty and length.</p>
      </div>

      <SourceSelector value={source} onChange={setSource} />

      <div>
        <CategorySelector
          categories={visibleCategories}
          value={selectedCategory}
          onChange={setCategoryId}
          loading={source === "live" && categoriesLoading}
        />
        <p className="mt-2 text-xs text-slate-500" data-testid="category-hint">
          {source === "live"
            ? `${categories.length} categories from Open Trivia DB.`
            : localCounts
              ? `My Questions has ${localCounts.easy} easy · ${localCounts.medium} medium · ${localCounts.hard} hard questions here.`
              : `${localCategories.length} categories in your built-in question bank.`}
        </p>
      </div>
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

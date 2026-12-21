import type { ReactNode } from "react";
import type { Difficulty } from "@/types/quiz";

const DIFFICULTY_STYLES: Record<Difficulty, string> = {
  easy: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
  medium: "border-amber-400/30 bg-amber-500/10 text-amber-300",
  hard: "border-rose-400/30 bg-rose-500/10 text-rose-300",
};

const base = "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold";

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  return (
    <span className={`${base} capitalize ${DIFFICULTY_STYLES[difficulty]}`} data-testid="difficulty">
      {difficulty}
    </span>
  );
}

export function CategoryBadge({ children }: { children: ReactNode }) {
  return (
    <span className={`${base} border-cyan-400/30 bg-cyan-500/10 text-cyan-200`} data-testid="category">
      {children}
    </span>
  );
}

export function SourceBadge({ children, backup = false }: { children: ReactNode; backup?: boolean }) {
  return (
    <span
      className={`${base} ${backup ? "border-amber-400/40 bg-amber-500/10 text-amber-200" : "border-violet-400/30 bg-violet-500/10 text-violet-200"}`}
      data-testid="source"
    >
      {children}
    </span>
  );
}

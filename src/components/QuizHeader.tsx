interface QuizHeaderProps {
  title: string;
  subtitle: string;
  /** Omit to hide the score (e.g. on the start screen). */
  score?: number;
  total?: number;
}

export default function QuizHeader({ title, subtitle, score, total }: QuizHeaderProps) {
  const showScore = score !== undefined && total !== undefined;

  return (
    <header className="flex items-center justify-between gap-4">
      <div className="min-w-0">
        <p className="truncate text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300/80" data-testid="header-subtitle">
          {subtitle}
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
          <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
            {title}
          </span>
        </h1>
      </div>

      {showScore && (
        <div
          className="flex shrink-0 flex-col items-center rounded-2xl border border-white/10 bg-white/5 px-4 py-2 shadow-inner"
          aria-live="polite"
          data-testid="score"
        >
          <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">Score</span>
          <span key={score} className="animate-pop text-xl font-bold tabular-nums text-emerald-300">
            <span data-testid="score-value">{score}</span>
            <span className="text-sm font-medium text-slate-400"> / {total}</span>
          </span>
        </div>
      )}
    </header>
  );
}

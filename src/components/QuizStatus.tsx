interface QuizStatusProps {
  variant: "loading" | "error";
  message: string;
  onRetry?: () => void;
}

/** Loading spinner or error message shown in place of a question. */
export default function QuizStatus({ variant, message, onRetry }: QuizStatusProps) {
  return (
    <section
      className="flex min-h-[22rem] animate-fade-up flex-col items-center justify-center gap-4 text-center"
      role={variant === "error" ? "alert" : "status"}
      data-testid={`quiz-${variant}`}
    >
      {variant === "loading" ? (
        <span
          aria-hidden
          className="size-12 animate-spin rounded-full border-4 border-white/10 border-t-violet-400"
        />
      ) : (
        <span aria-hidden className="text-4xl">🎬</span>
      )}

      <p className={variant === "error" ? "max-w-sm text-rose-200" : "text-slate-300"}>{message}</p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 font-semibold text-white shadow-lg shadow-violet-900/40 transition-all hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
        >
          Try Again
        </button>
      )}
    </section>
  );
}

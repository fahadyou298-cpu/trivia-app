import Button from "./ui/Button";

interface QuizResultsProps {
  score: number;
  total: number;
  onPlayAgain: () => void;
  onBackToStart: () => void;
  /** e.g. "General Knowledge · Easy · Live Questions" */
  summary?: string;
}

interface ResultMessage {
  emoji: string;
  title: string;
  message: string;
}

function getResultMessage(score: number, total: number): ResultMessage {
  const ratio = score / total;
  if (ratio === 1)
    return { emoji: "🏆", title: "Perfect score!", message: "Flawless! You're a true trivia champion." };
  if (ratio >= 0.8)
    return { emoji: "🌟", title: "Excellent work!", message: "So close to perfect — your general knowledge is impressive." };
  if (ratio >= 0.6)
    return { emoji: "👏", title: "Nice job!", message: "A solid result. A little more trivia and you'll ace it." };
  if (ratio >= 0.4)
    return { emoji: "🙂", title: "Not bad!", message: "You're getting there — give it another go to beat your score." };
  if (ratio > 0)
    return { emoji: "📚", title: "Keep learning!", message: "Every expert starts somewhere. Try again and see how you improve." };
  return { emoji: "💪", title: "Tough round!", message: "Don't give up — now you know the answers, try once more!" };
}

export default function QuizResults({ score, total, onPlayAgain, onBackToStart, summary }: QuizResultsProps) {
  const { emoji, title, message } = getResultMessage(score, total);
  const percent = Math.round((score / total) * 100);

  return (
    <section className="animate-fade-up text-center" aria-labelledby="results-title" data-testid="results">
      <div className="mx-auto flex size-20 animate-pop items-center justify-center rounded-full bg-gradient-to-br from-violet-500/30 to-cyan-400/30 text-4xl ring-1 ring-white/15">
        <span aria-hidden>{emoji}</span>
      </div>

      <h2 id="results-title" className="mt-5 text-2xl font-bold sm:text-3xl">
        {title}
      </h2>
      {summary && (
        <p className="mt-1 text-sm text-slate-400" data-testid="results-summary">
          {summary}
        </p>
      )}

      <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-slate-400">Your final score</p>
      <p className="mt-1 text-6xl font-extrabold tabular-nums" data-testid="final-score">
        <span className="bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">{score}</span>
        <span className="text-3xl font-semibold text-slate-500"> / {total}</span>
      </p>
      <p className="mt-1 text-sm text-slate-400">{percent}% correct</p>

      <p className="mx-auto mt-5 max-w-md text-base text-slate-300">{message}</p>

      <div className="mt-8 flex flex-col-reverse items-stretch justify-center gap-3 sm:flex-row sm:items-center">
        <Button variant="secondary" onClick={onBackToStart}>
          <span aria-hidden>⌂</span> Return to Start Screen
        </Button>
        <Button onClick={onPlayAgain} className="px-8">
          <span aria-hidden>↻</span> Play Again
        </Button>
      </div>
    </section>
  );
}

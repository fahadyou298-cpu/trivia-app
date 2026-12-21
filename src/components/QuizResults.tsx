interface QuizResultsProps {
  score: number;
  total: number;
  onPlayAgain: () => void;
}

export default function QuizResults({ score, total, onPlayAgain }: QuizResultsProps) {
  return (
    <section>
      <p>
        You scored {score} / {total}
      </p>
      <button type="button" onClick={onPlayAgain}>
        Play Again
      </button>
    </section>
  );
}

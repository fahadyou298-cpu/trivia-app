import type { Question } from "@/types/quiz";
import AnswerButton, { type AnswerState } from "./AnswerButton";

const LETTERS = ["A", "B", "C", "D"];

const DIFFICULTY_STYLES: Record<Question["difficulty"], string> = {
  easy: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
  medium: "border-amber-400/30 bg-amber-500/10 text-amber-300",
  hard: "border-rose-400/30 bg-rose-500/10 text-rose-300",
};

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  total: number;
  /** Index of the option the player picked, or null if not answered yet. */
  selectedIndex: number | null;
  onAnswer: (index: number) => void;
}

function getAnswerState(index: number, selected: number | null, correct: number): AnswerState {
  if (selected === null) return "idle";
  if (index === correct) return "correct";
  if (index === selected) return "wrong";
  return "dimmed";
}

export default function QuestionCard({
  question,
  questionNumber,
  total,
  selectedIndex,
  onAnswer,
}: QuestionCardProps) {
  const answered = selectedIndex !== null;
  const isCorrect = selectedIndex === question.correctIndex;

  return (
    <section key={question.id} className="animate-fade-up" aria-labelledby="question-text">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-violet-300" data-testid="question-number">
          Question {questionNumber} of {total}
        </p>
        <span
          className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${DIFFICULTY_STYLES[question.difficulty]}`}
          data-testid="difficulty"
        >
          {question.difficulty}
        </span>
      </div>
      <h2 id="question-text" className="mt-2 text-xl font-semibold leading-snug sm:text-2xl">
        {question.question}
      </h2>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {question.options.map((option, index) => (
          <AnswerButton
            key={`${index}-${option}`}
            label={option}
            letter={LETTERS[index]}
            state={getAnswerState(index, selectedIndex, question.correctIndex)}
            disabled={answered}
            onSelect={() => onAnswer(index)}
          />
        ))}
      </div>

      <div aria-live="polite" className="mt-5 min-h-[8.5rem] sm:min-h-[6.5rem]">
        {answered && (
          <div
            data-testid="feedback"
            className={`animate-fade-up rounded-2xl border px-4 py-3 ${
              isCorrect
                ? "border-emerald-400/40 bg-emerald-500/10"
                : "border-rose-400/40 bg-rose-500/10"
            }`}
          >
            <p className={`text-lg font-extrabold tracking-wide ${isCorrect ? "text-emerald-300" : "text-rose-300"}`}>
              {isCorrect ? "CORRECT! 🎉" : "WRONG! ❌"}
            </p>
            <p className="mt-1 text-sm text-slate-300">
              {isCorrect ? (
                <>
                  Nice! <strong className="text-emerald-300">{question.options[question.correctIndex]}</strong> is right.
                </>
              ) : (
                <>
                  The right answer is <strong className="text-emerald-300">{question.options[question.correctIndex]}</strong>.
                </>
              )}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

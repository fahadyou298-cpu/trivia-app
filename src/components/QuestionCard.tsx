import type { Question } from "@/types/quiz";
import AnswerButton, { type AnswerState } from "./AnswerButton";
import { CategoryBadge, DifficultyBadge, SourceBadge } from "./ui/Badges";

const LETTERS = ["A", "B", "C", "D"];

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  total: number;
  /** Index of the option the player picked, or null if not answered yet. */
  selectedIndex: number | null;
  onAnswer: (index: number) => void;
  /** Where the question came from, e.g. "Live Questions". */
  sourceLabel: string;
  isBackup?: boolean;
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
  sourceLabel,
  isBackup = false,
}: QuestionCardProps) {
  const answered = selectedIndex !== null;
  const isCorrect = selectedIndex === question.correctIndex;
  const correctAnswer = question.options[question.correctIndex];

  return (
    <section className="animate-fade-up" aria-labelledby="question-text">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-violet-300" data-testid="question-number">
          Question {questionNumber} of {total}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <SourceBadge backup={isBackup}>{sourceLabel}</SourceBadge>
          <CategoryBadge>{question.category}</CategoryBadge>
          <DifficultyBadge difficulty={question.difficulty} />
        </div>
      </div>
      <h2 id="question-text" className="mt-3 text-xl font-semibold leading-snug sm:text-2xl">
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
              isCorrect ? "border-emerald-400/40 bg-emerald-500/10" : "border-rose-400/40 bg-rose-500/10"
            }`}
          >
            <p className={`text-lg font-extrabold tracking-wide ${isCorrect ? "text-emerald-300" : "text-rose-300"}`}>
              {isCorrect ? "CORRECT! 🎉" : "WRONG! ❌"}
            </p>
            <p className="mt-1 text-sm text-slate-300">
              {isCorrect ? "Nice! " : "The right answer is "}
              <strong className="text-emerald-300">{correctAnswer}</strong>
              {isCorrect ? " is right." : "."}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

import type { Category, QuizProblem, QuizSettings } from "@/types/quiz";
import { getCategoryName } from "@/lib/categories";
import QuizStatus from "./QuizStatus";
import Button from "./ui/Button";

interface QuizProblemViewProps {
  problem: QuizProblem;
  categories: Category[];
  onTry: (settings: QuizSettings) => void;
  onBackToStart: () => void;
  /** Clears the "already seen" history so questions can be played again. */
  onResetHistory: () => void;
}

function describe(problem: QuizProblem, categoryName: string) {
  const { amount, difficulty } = problem.settings;

  switch (problem.kind) {
    case "insufficient": {
      const { available } = problem;
      const detail =
        available === null
          ? "We couldn't find out how many are available."
          : available < amount
            ? `Open Trivia DB has only ${available} ${difficulty} question${available === 1 ? "" : "s"} in this category (including true/false ones).`
            : `Open Trivia DB lists ${available} ${difficulty} questions here, but fewer than ${amount} of them are multiple choice.`;
      return {
        title: "Not enough questions",
        message: (
          <>
            There aren&apos;t enough <strong>{difficulty}</strong> questions in <strong>{categoryName}</strong> for a{" "}
            {amount}-question quiz. {detail}
          </>
        ),
      };
    }
    case "exhausted":
      return {
        title: "You've seen these questions",
        message: (
          <>
            You&apos;ve already played the available <strong>{difficulty}</strong> questions in{" "}
            <strong>{categoryName}</strong> this session, and we never repeat a question. Try another difficulty or
            category.
          </>
        ),
      };
    case "unavailable":
      return {
        title: "Live questions are unavailable",
        message: (
          <>
            We couldn&apos;t reach Open Trivia DB, and the backup question bank{" "}
            {problem.reason === "no-category" ? (
              <>
                has no <strong>{categoryName}</strong> questions
              </>
            ) : (
              <>
                doesn&apos;t have {amount} unplayed <strong>{difficulty}</strong> questions in{" "}
                <strong>{categoryName}</strong>
              </>
            )}
            . Please choose another category or difficulty, or try again in a moment.
          </>
        ),
      };
    case "error":
      return { title: "We couldn't start this quiz", message: problem.message };
  }
}

function alternativeLabel(base: QuizSettings, alt: QuizSettings, categories: Category[]) {
  if (alt.categoryId !== base.categoryId) return `Try ${getCategoryName(alt.categoryId, categories)}`;
  if (alt.difficulty !== base.difficulty) return `Try ${alt.difficulty}`;
  if (alt.amount !== base.amount) return `Play ${alt.amount} questions instead`;
  return "Try again";
}

/** Friendly explanation of why a quiz can't start, with alternatives to pick from. */
export default function QuizProblemView({
  problem,
  categories,
  onTry,
  onBackToStart,
  onResetHistory,
}: QuizProblemViewProps) {
  const { title, message } = describe(problem, getCategoryName(problem.settings.categoryId, categories));
  const alternatives = problem.kind === "error" ? [] : problem.alternatives;

  return (
    <QuizStatus variant="error" title={title} message={message}>
      {alternatives.length > 0 && (
        <div className="w-full" data-testid="alternatives">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-400">You could try</p>
          <div className="flex flex-wrap justify-center gap-2">
            {alternatives.map(({ settings, available }) => (
              <Button key={`${settings.categoryId}-${settings.difficulty}-${settings.amount}`} onClick={() => onTry(settings)} className="text-sm">
                {alternativeLabel(problem.settings, settings, categories)}
                {available !== null && <span className="text-xs font-normal opacity-80">(up to {available} left)</span>}
              </Button>
            ))}
          </div>
        </div>
      )}
      <div className="flex flex-wrap justify-center gap-2">
        {(problem.kind === "error" || problem.kind === "unavailable") && (
          <Button onClick={() => onTry(problem.settings)}>Try again</Button>
        )}
        <Button variant="secondary" onClick={onBackToStart}>
          ← Change selection
        </Button>
        {problem.kind === "exhausted" && (
          <Button variant="secondary" onClick={onResetHistory}>
            ↺ Reset question history
          </Button>
        )}
      </div>
    </QuizStatus>
  );
}

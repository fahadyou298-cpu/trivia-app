export type Difficulty = "easy" | "medium" | "hard";

export const DIFFICULTIES: Difficulty[] = ["easy", "medium", "hard"];

export interface Category {
  id: number;
  name: string;
}

export const QUESTION_COUNTS = [5, 10, 15] as const;
export type QuestionCount = (typeof QUESTION_COUNTS)[number];

/** "live" = Open Trivia DB, "local" = the app's own question bank ("My Questions"). */
export type QuestionSource = "live" | "local";

/** What the player picks on the start screen. */
export interface QuizSettings {
  source: QuestionSource;
  categoryId: number;
  difficulty: Difficulty;
  amount: QuestionCount;
}

/** Another selection the player can switch to when theirs can't be played. */
export interface QuizAlternative {
  settings: QuizSettings;
  /** How many questions are available for that selection, if known. */
  available: number | null;
}

/** Why a quiz couldn't start, with what the player can do instead. */
export type QuizProblem =
  | { kind: "insufficient"; settings: QuizSettings; available: number | null; alternatives: QuizAlternative[] }
  | { kind: "exhausted"; settings: QuizSettings; alternatives: QuizAlternative[] }
  /** Live questions failed and the backup bank can't cover this selection either. */
  | { kind: "unavailable"; settings: QuizSettings; reason: "no-category" | "not-enough"; alternatives: QuizAlternative[] }
  | { kind: "error"; settings: QuizSettings; message: string };

/** A quiz question ready for the UI: decoded text and shuffled options. */
export interface Question {
  id: string;
  question: string;
  category: string;
  difficulty: Difficulty;
  /** Exactly four options, in random order. */
  options: [string, string, string, string];
  /** Index (0–3) of the correct option inside `options`. */
  correctIndex: number;
}

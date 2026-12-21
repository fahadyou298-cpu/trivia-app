export type Difficulty = "easy" | "medium" | "hard";

export const DIFFICULTIES: Difficulty[] = ["easy", "medium", "hard"];

export interface Category {
  id: number;
  name: string;
}

/** What the player picks on the start screen. */
export interface QuizSettings {
  categoryId: number;
  difficulty: Difficulty;
  amount: number;
}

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

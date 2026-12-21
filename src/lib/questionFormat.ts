import type { Difficulty, Question } from "@/types/quiz";
import { decodeHtml } from "./decodeHtml";
import { shuffle } from "./shuffle";

/** Source-independent shape of a question before it is prepared for the UI. */
export interface RawQuestion {
  category: string;
  difficulty: Difficulty;
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
}

const clean = (text: string) => decodeHtml(text).trim();

/** Usable if it has a question, 1 correct and 3 distinct incorrect answers. */
export function isValidQuestion(q: RawQuestion): boolean {
  if (!q.question?.trim() || !q.correct_answer?.trim()) return false;
  if (!Array.isArray(q.incorrect_answers) || q.incorrect_answers.length !== 3) return false;
  const answers = [q.correct_answer, ...q.incorrect_answers].map(clean);
  return answers.every(Boolean) && new Set(answers).size === 4;
}

/**
 * Lower-cased, entity-decoded, punctuation-free text, used to detect the same
 * question even when spacing, quotes or casing differ.
 */
export function normalizeQuestionText(text: string): string {
  return decodeHtml(text)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Decodes the text and shuffles the four answers, remembering where the correct one landed. */
export function toQuestion(raw: RawQuestion): Question {
  const correct = clean(raw.correct_answer);
  const options = shuffle([correct, ...raw.incorrect_answers.map(clean)]);

  return {
    id: normalizeQuestionText(raw.question),
    question: clean(raw.question),
    category: clean(raw.category),
    difficulty: raw.difficulty,
    options: options as Question["options"],
    correctIndex: options.indexOf(correct),
  };
}

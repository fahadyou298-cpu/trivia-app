import { LOCAL_QUESTION_BANK } from "@/data/localQuestions";
import { DIFFICULTIES, type Category, type Difficulty, type Question, type QuizSettings } from "@/types/quiz";
import { suggestAlternatives } from "./alternatives";
import { getCategoryName } from "./categories";
import { normalizeQuestionText, toQuestion, type RawQuestion } from "./questionFormat";
import { getSeenQuestions } from "./questionHistory";
import { QuizProblemError } from "./quizErrors";
import { shuffle } from "./shuffle";

/** Categories that have questions in the local bank. */
export function getLocalCategories(): Category[] {
  return Object.keys(LOCAL_QUESTION_BANK)
    .map(Number)
    .map((id) => ({ id, name: getCategoryName(id) }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** Total local questions per difficulty for a category. */
export function getLocalCounts(categoryId: number): Record<Difficulty, number> {
  return Object.fromEntries(DIFFICULTIES.map((d) => [d, LOCAL_QUESTION_BANK[categoryId]?.[d]?.length ?? 0])) as Record<
    Difficulty,
    number
  >;
}

export const hasLocalCategory = (categoryId: number) => categoryId in LOCAL_QUESTION_BANK;

function rawQuestions(categoryId: number, difficulty: Difficulty): RawQuestion[] {
  const category = getCategoryName(categoryId);
  return (LOCAL_QUESTION_BANK[categoryId]?.[difficulty] ?? []).map(([question, correct, ...wrong]) => ({
    category,
    difficulty,
    question,
    correct_answer: correct,
    incorrect_answers: wrong,
  }));
}

function unseenQuestions(categoryId: number, difficulty: Difficulty): RawQuestion[] {
  const seen = getSeenQuestions();
  return rawQuestions(categoryId, difficulty).filter((q) => !seen.has(normalizeQuestionText(q.question)));
}

/** Unseen local questions per difficulty for a category. */
function unseenCounts(categoryId: number): Record<Difficulty, number> {
  return Object.fromEntries(DIFFICULTIES.map((d) => [d, unseenQuestions(categoryId, d).length])) as Record<
    Difficulty,
    number
  >;
}

/** Other local categories that can cover this difficulty and question count. */
function otherCategoryAlternatives(settings: QuizSettings) {
  return getLocalCategories()
    .filter((c) => c.id !== settings.categoryId)
    .map((c) => ({ settings: { ...settings, categoryId: c.id }, available: unseenQuestions(c.id, settings.difficulty).length }))
    .filter((alt) => alt.available >= settings.amount);
}

/**
 * Picks `amount` unseen questions from the local bank. Throws a QuizProblemError
 * when the bank doesn't have the category, or not enough (unseen) questions.
 */
export function getLocalQuestions(settings: QuizSettings): Question[] {
  if (!hasLocalCategory(settings.categoryId)) {
    throw new QuizProblemError({
      kind: "unavailable",
      settings,
      reason: "no-category",
      alternatives: otherCategoryAlternatives(settings),
    });
  }

  const total = rawQuestions(settings.categoryId, settings.difficulty).length;
  const unseen = unseenQuestions(settings.categoryId, settings.difficulty);

  if (unseen.length < settings.amount) {
    const alternatives = [
      ...suggestAlternatives(settings, unseenCounts(settings.categoryId)),
      ...otherCategoryAlternatives(settings),
    ];
    throw new QuizProblemError(
      total < settings.amount
        ? { kind: "insufficient", settings, available: total, alternatives }
        : { kind: "exhausted", settings, alternatives },
    );
  }

  return shuffle(unseen).slice(0, settings.amount).map(toQuestion);
}

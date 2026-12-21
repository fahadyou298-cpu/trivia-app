import type { OpenTdbCategoriesResponse, OpenTdbCountResponse, OpenTdbResponse } from "@/types/opentdb";
import type { Category, Difficulty, Question, QuizProblem, QuizSettings } from "@/types/quiz";
import { suggestAlternatives } from "./alternatives";
import { OPEN_TDB_CATEGORIES } from "./categories";
import { isValidQuestion, toQuestion } from "./questionFormat";

const BASE_URL = "https://opentdb.com";
/** Open Trivia DB allows one request per IP every 5 seconds. */
const RATE_LIMIT_WAIT_MS = 5500;
const MAX_ATTEMPTS = 3;

/** Thrown when the quiz can't start; carries details the UI can explain. */
export class QuizProblemError extends Error {
  constructor(public problem: QuizProblem) {
    super(problem.kind);
  }
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`Trivia service responded with HTTP ${res.status}.`);
  return (await res.json()) as T;
}

/** Loads the category list, falling back to the built-in copy if the API is unreachable. */
export async function fetchCategories(): Promise<Category[]> {
  try {
    const data = await getJson<OpenTdbCategoriesResponse>(`${BASE_URL}/api_category.php`);
    if (data.trivia_categories?.length) return data.trivia_categories;
  } catch {
    // fall through to the built-in list
  }
  return OPEN_TDB_CATEGORIES;
}

/**
 * Number of questions per difficulty in a category. Note: Open Trivia DB counts
 * true/false questions too, so the multiple-choice number may be a little lower.
 */
export async function fetchCategoryCounts(categoryId: number): Promise<Record<Difficulty, number> | null> {
  try {
    const data = await getJson<OpenTdbCountResponse>(`${BASE_URL}/api_count.php?category=${categoryId}`);
    const c = data.category_question_count;
    return { easy: c.total_easy_question_count, medium: c.total_medium_question_count, hard: c.total_hard_question_count };
  } catch {
    return null;
  }
}

async function insufficientProblem(settings: QuizSettings): Promise<QuizProblem> {
  const counts = await fetchCategoryCounts(settings.categoryId);
  return {
    kind: "insufficient",
    settings,
    available: counts ? counts[settings.difficulty] : null,
    alternatives: suggestAlternatives(settings, counts),
  };
}

export function buildQuestionsUrl({ amount, categoryId, difficulty }: QuizSettings): string {
  const params = new URLSearchParams({
    amount: String(amount),
    category: String(categoryId),
    difficulty,
    type: "multiple",
  });
  return `${BASE_URL}/api.php?${params}`;
}

/** Fetches exactly `amount` multiple-choice questions for the chosen category and difficulty. */
export async function fetchLiveQuestions(settings: QuizSettings): Promise<Question[]> {
  const url = buildQuestionsUrl(settings);

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const res = await fetch(url, { cache: "no-store" });
    if (res.status !== 429) {
      if (!res.ok) throw new Error(`Trivia service responded with HTTP ${res.status}.`);
      const data = (await res.json()) as OpenTdbResponse;

      if (data.response_code === 0) {
        const valid = data.results.filter((q) => q.type === "multiple" && isValidQuestion(q));
        if (valid.length < settings.amount) throw new QuizProblemError(await insufficientProblem(settings));
        return valid.slice(0, settings.amount).map(toQuestion);
      }
      if (data.response_code === 1) throw new QuizProblemError(await insufficientProblem(settings));
      if (data.response_code !== 5) {
        throw new QuizProblemError({ kind: "error", settings, message: "The trivia service rejected this request." });
      }
    }
    if (attempt < MAX_ATTEMPTS) await wait(RATE_LIMIT_WAIT_MS);
  }
  throw new QuizProblemError({
    kind: "error",
    settings,
    message: "The trivia service is busy right now. Please wait a few seconds and try again.",
  });
}

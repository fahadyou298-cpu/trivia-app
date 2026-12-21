import type {
  OpenTdbCategoriesResponse,
  OpenTdbResponse,
} from "@/types/opentdb";
import type { Category, Question, QuizSettings } from "@/types/quiz";
import { OPEN_TDB_CATEGORIES } from "./categories";
import { isValidQuestion, toQuestion } from "./questionFormat";

const BASE_URL = "https://opentdb.com";
/** Open Trivia DB allows one request per IP every 5 seconds. */
const RATE_LIMIT_WAIT_MS = 5500;
const MAX_ATTEMPTS = 3;

export class TriviaApiError extends Error {}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new TriviaApiError(`Trivia service responded with HTTP ${res.status}.`);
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

export function buildQuestionsUrl({ amount, categoryId, difficulty }: QuizSettings): string {
  const params = new URLSearchParams({
    amount: String(amount),
    category: String(categoryId),
    difficulty,
    type: "multiple",
  });
  return `${BASE_URL}/api.php?${params}`;
}

/** Fetches `amount` questions for the chosen category and difficulty. */
export async function fetchLiveQuestions(settings: QuizSettings): Promise<Question[]> {
  const url = buildQuestionsUrl(settings);

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const res = await fetch(url, { cache: "no-store" });
    if (res.status !== 429) {
      if (!res.ok) throw new TriviaApiError(`Trivia service responded with HTTP ${res.status}.`);
      const data = (await res.json()) as OpenTdbResponse;
      if (data.response_code === 0) {
        const valid = data.results.filter((q) => q.type === "multiple" && isValidQuestion(q));
        if (valid.length < settings.amount) {
          throw new TriviaApiError(`Only ${valid.length} usable questions were returned.`);
        }
        return valid.slice(0, settings.amount).map(toQuestion);
      }
      if (data.response_code !== 5) throw new TriviaApiError("Not enough questions for this selection.");
    }
    if (attempt < MAX_ATTEMPTS) await wait(RATE_LIMIT_WAIT_MS);
  }
  throw new TriviaApiError("Too many requests to the trivia service. Please wait a moment.");
}

import type {
  OpenTdbCategoriesResponse,
  OpenTdbCountResponse,
  OpenTdbQuestion,
  OpenTdbResponse,
  OpenTdbTokenResponse,
} from "@/types/opentdb";
import type { Category, Difficulty, Question, QuizProblem, QuizSettings } from "@/types/quiz";
import { suggestAlternatives } from "./alternatives";
import { QuizProblemError } from "./quizErrors";
import { getCategoryName, OPEN_TDB_CATEGORIES } from "./categories";
import { isValidQuestion, normalizeQuestionText, toQuestion } from "./questionFormat";
import { clearStoredToken, countSeenIn, getSeenQuestions, getStoredToken, storeToken } from "./questionHistory";

const BASE_URL = "https://opentdb.com";
/** Open Trivia DB allows one request per IP every 5 seconds. */
const RATE_LIMIT_WAIT_MS = 5500;
const MAX_ATTEMPTS = 3;

/** Give up on a request after this long and treat the service as unreachable. */
const REQUEST_TIMEOUT_MS = 8000;

const fetchOptions = (): RequestInit => ({ cache: "no-store", signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url, fetchOptions());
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

/**
 * Explains why the API couldn't supply enough questions: either the category
 * doesn't have that many at all ("insufficient"), or this session has already
 * used them up ("exhausted").
 */
async function notEnoughProblem(settings: QuizSettings): Promise<QuizProblem> {
  const counts = await fetchCategoryCounts(settings.categoryId);
  const category = getCategoryName(settings.categoryId);
  const seenIn = (d: Difficulty) => countSeenIn(category, d);

  // Questions still unseen this session, per difficulty.
  const remaining = counts && {
    easy: Math.max(0, counts.easy - seenIn("easy")),
    medium: Math.max(0, counts.medium - seenIn("medium")),
    hard: Math.max(0, counts.hard - seenIn("hard")),
  };
  const alternatives = suggestAlternatives(settings, remaining);
  const total = counts ? counts[settings.difficulty] : null;

  if (seenIn(settings.difficulty) > 0 && (total === null || total >= settings.amount)) {
    return { kind: "exhausted", settings, alternatives };
  }
  return { kind: "insufficient", settings, available: total, alternatives };
}

/** Gets this session's Open Trivia DB token, requesting a new one if needed. */
async function getSessionToken(forceNew = false): Promise<string | null> {
  if (!forceNew) {
    const stored = getStoredToken();
    if (stored) return stored;
  }
  try {
    const data = await getJson<OpenTdbTokenResponse>(`${BASE_URL}/api_token.php?command=request`);
    if (data.response_code === 0 && data.token) {
      storeToken(data.token);
      return data.token;
    }
  } catch {
    // Without a token the local "seen" list still prevents repeats.
  }
  return null;
}

export function buildQuestionsUrl(
  { categoryId, difficulty }: Pick<QuizSettings, "categoryId" | "difficulty">,
  amount: number,
  token?: string | null,
): string {
  const params = new URLSearchParams({
    amount: String(amount),
    category: String(categoryId),
    difficulty,
    type: "multiple",
  });
  if (token) params.set("token", token);
  return `${BASE_URL}/api.php?${params}`;
}

/** One request for `amount` questions; handles rate limits and expired tokens. */
async function requestQuestions(settings: QuizSettings, amount: number): Promise<OpenTdbQuestion[]> {
  let token = await getSessionToken();

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const res = await fetch(buildQuestionsUrl(settings, amount, token), fetchOptions());

    if (res.status !== 429) {
      if (!res.ok) throw new Error(`Trivia service responded with HTTP ${res.status}.`);
      const data = (await res.json()) as OpenTdbResponse;

      switch (data.response_code) {
        case 0:
          return data.results;
        case 1: // not enough questions for the query
        case 4: // token has no unused questions left for the query
          throw new QuizProblemError(await notEnoughProblem(settings));
        case 3: // token expired or unknown
          clearStoredToken();
          token = await getSessionToken(true);
          continue;
        case 5: // rate limited; wait and retry
          break;
        default:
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

/**
 * Fetches `amount` multiple-choice questions for the chosen category and
 * difficulty that the player hasn't seen this session.
 */
export async function fetchLiveQuestions(settings: QuizSettings): Promise<Question[]> {
  const seen = getSeenQuestions();
  const picked = new Map<string, OpenTdbQuestion>();
  const MAX_TOP_UPS = 2;

  for (let round = 0; round <= MAX_TOP_UPS && picked.size < settings.amount; round++) {
    if (round > 0) await wait(RATE_LIMIT_WAIT_MS);
    // Later rounds only top up questions that were dropped as duplicates or invalid.
    const batch = await requestQuestions(settings, settings.amount - picked.size);

    for (const q of batch) {
      const key = normalizeQuestionText(q.question);
      if (q.type === "multiple" && isValidQuestion(q) && !seen.has(key) && !picked.has(key)) picked.set(key, q);
    }
  }

  if (picked.size < settings.amount) throw new QuizProblemError(await notEnoughProblem(settings));
  return [...picked.values()].slice(0, settings.amount).map(toQuestion);
}

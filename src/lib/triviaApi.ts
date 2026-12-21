import type { OpenTdbQuestion, OpenTdbResponse } from "@/types/opentdb";
import type { Question } from "@/types/quiz";
import { decodeHtml } from "./decodeHtml";
import { shuffle } from "./shuffle";

export const FILM_CATEGORY_ID = 11;
export const FILM_CATEGORY_NAME = "Entertainment: Film";
const API_URL = `https://opentdb.com/api.php?amount=50&category=${FILM_CATEGORY_ID}`;

/** Open Trivia DB allows one request per IP every 5 seconds. */
const RATE_LIMIT_WAIT_MS = 5500;
const MAX_ATTEMPTS = 3;

const RESPONSE_ERRORS: Record<number, string> = {
  1: "The trivia service has no questions for this category right now.",
  2: "The trivia request was invalid.",
  3: "The trivia session token was not found.",
  4: "The trivia session ran out of questions.",
  5: "Too many requests to the trivia service.",
};

export class TriviaApiError extends Error {}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Fetches the raw 50-question batch, retrying when rate limited. */
async function fetchQuestionBatch(signal?: AbortSignal): Promise<OpenTdbQuestion[]> {
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const res = await fetch(API_URL, { cache: "no-store", signal });
    const rateLimited = res.status === 429;
    let data: OpenTdbResponse | null = null;

    if (!rateLimited) {
      if (!res.ok) throw new TriviaApiError(`Trivia service responded with HTTP ${res.status}.`);
      data = (await res.json()) as OpenTdbResponse;
      if (data.response_code === 0) return data.results ?? [];
      if (data.response_code !== 5) {
        throw new TriviaApiError(RESPONSE_ERRORS[data.response_code] ?? "Unexpected trivia response.");
      }
    }

    if (attempt < MAX_ATTEMPTS) await wait(RATE_LIMIT_WAIT_MS);
  }
  throw new TriviaApiError(RESPONSE_ERRORS[5]);
}

/** A raw question is usable if it is multiple choice with 1 correct + 3 distinct incorrect answers. */
function isValidQuestion(q: OpenTdbQuestion): boolean {
  if (q.type !== "multiple" || q.category !== FILM_CATEGORY_NAME) return false;
  if (!q.question?.trim() || !q.correct_answer?.trim()) return false;
  if (!Array.isArray(q.incorrect_answers) || q.incorrect_answers.length !== 3) return false;
  const answers = [q.correct_answer, ...q.incorrect_answers].map((a) => decodeHtml(a).trim());
  return answers.every(Boolean) && new Set(answers).size === 4;
}

/** Decodes the text and shuffles the four answers, remembering where the correct one landed. */
export function toQuestion(raw: OpenTdbQuestion, index: number): Question {
  const correct = decodeHtml(raw.correct_answer).trim();
  const options = shuffle([correct, ...raw.incorrect_answers.map((a) => decodeHtml(a).trim())]);

  return {
    id: `${index}-${raw.question}`,
    question: decodeHtml(raw.question).trim(),
    category: decodeHtml(raw.category),
    difficulty: raw.difficulty,
    options: options as Question["options"],
    correctIndex: options.indexOf(correct),
  };
}

/**
 * Fetches 50 fresh Film questions and returns `count` random, valid ones
 * ready for the quiz.
 */
export async function fetchQuizQuestions(count = 5, signal?: AbortSignal): Promise<Question[]> {
  const batch = await fetchQuestionBatch(signal);
  const valid = batch.filter(isValidQuestion);

  if (valid.length < count) {
    throw new TriviaApiError(`Only ${valid.length} usable questions were returned; ${count} are needed.`);
  }

  return shuffle(valid).slice(0, count).map(toQuestion);
}

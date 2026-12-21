/**
 * Remembers which questions the player has already seen in this browser
 * session (survives Play Again and page reloads, cleared when the tab closes).
 * Questions are compared by normalized text, see `normalizeQuestionText`.
 */
const SEEN_KEY = "trivia:seen-questions";

/** normalized question text → "<category>|<difficulty>" it was seen in */
type SeenRecord = Record<string, string>;

function storage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.sessionStorage;
  } catch {
    return null; // storage can be blocked (e.g. some private modes)
  }
}

let memoryFallback: SeenRecord = {};

function readSeen(): SeenRecord {
  const raw = storage()?.getItem(SEEN_KEY);
  if (!raw) return { ...memoryFallback };
  try {
    return { ...memoryFallback, ...(JSON.parse(raw) as SeenRecord) };
  } catch {
    return { ...memoryFallback };
  }
}

export const historyGroup = (category: string, difficulty: string) => `${category}|${difficulty}`;

export function getSeenQuestions(): Set<string> {
  return new Set(Object.keys(readSeen()));
}

/** How many questions of a category + difficulty the player has seen this session. */
export function countSeenIn(category: string, difficulty: string): number {
  const group = historyGroup(category, difficulty);
  return Object.values(readSeen()).filter((g) => g === group).length;
}

export function markQuestionSeen(normalizedText: string, category: string, difficulty: string): void {
  const seen = readSeen();
  if (seen[normalizedText]) return;
  seen[normalizedText] = historyGroup(category, difficulty);
  memoryFallback = seen;
  storage()?.setItem(SEEN_KEY, JSON.stringify(seen));
}

/** Session token storage for Open Trivia DB (it also refuses to repeat questions per token). */
const TOKEN_KEY = "trivia:opentdb-token";

export const getStoredToken = () => storage()?.getItem(TOKEN_KEY) ?? null;
export const storeToken = (token: string) => storage()?.setItem(TOKEN_KEY, token);
export const clearStoredToken = () => storage()?.removeItem(TOKEN_KEY);

/** Forget everything seen this session (used by "Reset question history"). */
export function clearQuestionHistory(): void {
  memoryFallback = {};
  storage()?.removeItem(SEEN_KEY);
  clearStoredToken();
}

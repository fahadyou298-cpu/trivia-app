import { DIFFICULTIES, QUESTION_COUNTS, type Difficulty, type QuizAlternative, type QuizSettings } from "@/types/quiz";

/**
 * Suggests selections that can be played: other difficulties with enough
 * questions, then a smaller question count for the chosen difficulty.
 */
export function suggestAlternatives(
  settings: QuizSettings,
  availableByDifficulty: Record<Difficulty, number> | null,
): QuizAlternative[] {
  if (!availableByDifficulty) return [];

  const otherDifficulties = DIFFICULTIES.filter(
    (d) => d !== settings.difficulty && availableByDifficulty[d] >= settings.amount,
  ).map((difficulty) => ({ settings: { ...settings, difficulty }, available: availableByDifficulty[difficulty] }));

  const available = availableByDifficulty[settings.difficulty];
  const smallerCount = [...QUESTION_COUNTS].reverse().find((n) => n < settings.amount && n <= available);
  const fewerQuestions = smallerCount
    ? [{ settings: { ...settings, amount: smallerCount }, available }]
    : [];

  return [...otherDifficulties, ...fewerQuestions];
}

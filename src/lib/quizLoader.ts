import type { Question, QuizSettings } from "@/types/quiz";
import { getLocalQuestions } from "./localBank";
import { fetchLiveQuestions } from "./opentdb";
import { QuizProblemError } from "./quizErrors";

export interface LoadedQuiz {
  questions: Question[];
  /** True when live questions failed and the local bank was used instead. */
  usedBackup: boolean;
}

/**
 * Loads questions from the selected source. If Open Trivia DB can't be reached
 * (offline, timeout, server error, persistent rate limit), it falls back to the
 * local bank with the same category, difficulty and count.
 */
export async function loadQuiz(settings: QuizSettings): Promise<LoadedQuiz> {
  if (settings.source === "local") {
    return { questions: getLocalQuestions(settings), usedBackup: false };
  }

  try {
    return { questions: await fetchLiveQuestions(settings), usedBackup: false };
  } catch (err) {
    // The API answered but this selection can't be played: explain, don't swap sources.
    if (err instanceof QuizProblemError && err.problem.kind !== "error") throw err;
  }

  try {
    return { questions: getLocalQuestions(settings), usedBackup: true };
  } catch (err) {
    if (err instanceof QuizProblemError && err.problem.kind !== "unavailable") {
      const alternatives = "alternatives" in err.problem ? err.problem.alternatives : [];
      throw new QuizProblemError({ kind: "unavailable", settings, reason: "not-enough", alternatives });
    }
    throw err;
  }
}

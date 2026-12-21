import type { QuizProblem } from "@/types/quiz";

/** Thrown when a quiz can't start; carries details the UI can explain. */
export class QuizProblemError extends Error {
  constructor(public problem: QuizProblem) {
    super(problem.kind);
  }
}

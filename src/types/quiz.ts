export interface Question {
  id: number;
  question: string;
  options: [string, string, string, string];
  /** Index (0–3) of the correct option. */
  correctIndex: number;
  /** Short fun fact shown after answering. */
  fact: string;
}

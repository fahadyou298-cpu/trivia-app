/** Types for the Open Trivia Database API (https://opentdb.com/api_config.php). */

/**
 * 0 Success · 1 No results · 2 Invalid parameter · 3 Token not found
 * 4 Token empty · 5 Rate limit (one request per 5 seconds per IP)
 */
export type OpenTdbResponseCode = 0 | 1 | 2 | 3 | 4 | 5;

export interface OpenTdbQuestion {
  type: "multiple" | "boolean";
  difficulty: "easy" | "medium" | "hard";
  category: string;
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
}

export interface OpenTdbResponse {
  response_code: OpenTdbResponseCode;
  results: OpenTdbQuestion[];
}

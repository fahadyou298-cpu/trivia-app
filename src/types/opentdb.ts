/** Types for the Open Trivia Database API (https://opentdb.com/api_config.php). */

/**
 * 0 Success · 1 No results (not enough questions) · 2 Invalid parameter
 * 3 Token not found · 4 Token empty (all questions for the query used)
 * 5 Rate limit (one request per 5 seconds per IP)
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

export interface OpenTdbCategoriesResponse {
  trivia_categories: { id: number; name: string }[];
}

export interface OpenTdbCountResponse {
  category_id: number;
  category_question_count: {
    total_question_count: number;
    total_easy_question_count: number;
    total_medium_question_count: number;
    total_hard_question_count: number;
  };
}

export interface OpenTdbTokenResponse {
  response_code: OpenTdbResponseCode;
  token?: string;
}

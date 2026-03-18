export interface Answer {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  topicId: string;
  text: string;
  answers: Answer[];
  correctAnswerIds: string[];
  explanation: string;
}

export interface Topic {
  id: string;
  title: string;
  icon: string;
}

export interface QuestionProgress {
  questionId: string;
  correctCount: number;  // 0..3, при 3 — выучено
  lastShown: number;     // timestamp
}

export interface QuizState {
  progress: Record<string, QuestionProgress>;
}

export type AnswerResult = 'correct' | 'incorrect' | 'skipped';

export interface AnswerFeedback {
  result: AnswerResult;
  correctAnswerIds: string[];
  explanation: string;
}

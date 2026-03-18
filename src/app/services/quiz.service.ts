import { Injectable, signal, computed } from '@angular/core';
import { Question, Topic, QuestionProgress, AnswerFeedback } from '../models/quiz.model';
import { TOPICS, QUESTIONS } from '../data/questions.data';

const STORAGE_KEY = 'interview_prep_state';
const MAX_CORRECT = 3;

@Injectable({ providedIn: 'root' })
export class QuizService {
  readonly topics: Topic[] = TOPICS;
  readonly allQuestions: Question[] = QUESTIONS;

  readonly selectedTopicId = signal<string>(TOPICS[0].id);
  readonly currentQuestion = signal<Question | null>(null);
  readonly feedback = signal<AnswerFeedback | null>(null);
  readonly progress = signal<Record<string, QuestionProgress>>(this.loadProgress());

  readonly topicQuestions = computed(() =>
    this.allQuestions.filter(q => q.topicId === this.selectedTopicId())
  );

  readonly learnedCount = computed(() =>
    this.topicQuestions().filter(q => this.getProgress(q.id).correctCount >= MAX_CORRECT).length
  );

  readonly totalCount = computed(() => this.topicQuestions().length);

  selectTopic(topicId: string): void {
    this.selectedTopicId.set(topicId);
    this.feedback.set(null);
    this.nextQuestion();
  }

  nextQuestion(): void {
    this.feedback.set(null);
    const pool = this.buildPool();
    if (pool.length === 0) {
      this.currentQuestion.set(null);
      return;
    }
    const question = this.pickWeighted(pool);
    this.currentQuestion.set(question);
    this.updateLastShown(question.id);
  }

  submitAnswer(selectedIds: string[]): AnswerFeedback {
    const question = this.currentQuestion();
    if (!question) throw new Error('No active question');

    const isSkipped = selectedIds.length === 0;
    const isCorrect =
      !isSkipped &&
      selectedIds.length === question.correctAnswerIds.length &&
      selectedIds.every(id => question.correctAnswerIds.includes(id));

    if (isCorrect) {
      this.incrementCorrect(question.id);
    } else if (!isSkipped) {
      this.decrementCorrect(question.id);
    }

    const result = isSkipped ? 'skipped' : isCorrect ? 'correct' : 'incorrect';
    const feedbackData: AnswerFeedback = {
      result,
      correctAnswerIds: question.correctAnswerIds,
      explanation: question.explanation,
    };
    this.feedback.set(feedbackData);
    return feedbackData;
  }

  getProgress(questionId: string): QuestionProgress {
    return this.progress()[questionId] ?? { questionId, correctCount: 0, lastShown: 0 };
  }

  resetTopic(): void {
    this.resetTopicById(this.selectedTopicId());
  }

  resetTopicById(topicId: string): void {
    const updated = { ...this.progress() };
    this.allQuestions
      .filter(q => q.topicId === topicId)
      .forEach(q => { delete updated[q.id]; });
    this.progress.set(updated);
    this.saveProgress(updated);
    if (topicId === this.selectedTopicId()) {
      this.feedback.set(null);
      this.nextQuestion();
    }
  }

  // ── private ───────────────────────────────────────────────

  private buildPool(): Question[] {
    return this.topicQuestions().filter(q => {
      const p = this.getProgress(q.id);
      return p.correctCount < MAX_CORRECT;
    });
  }

  private pickWeighted(pool: Question[]): Question {
    const weighted = pool.map(q => {
      const p = this.getProgress(q.id);
      const weight = MAX_CORRECT - p.correctCount;
      return { q, weight };
    });
    const total = weighted.reduce((s, w) => s + w.weight, 0);
    let rand = Math.random() * total;
    for (const { q, weight } of weighted) {
      rand -= weight;
      if (rand <= 0) return q;
    }
    return pool[pool.length - 1];
  }

  private incrementCorrect(questionId: string): void {
    const p = this.getProgress(questionId);
    this.updateProgress(questionId, Math.min(MAX_CORRECT, p.correctCount + 1));
  }

  private decrementCorrect(questionId: string): void {
    const p = this.getProgress(questionId);
    this.updateProgress(questionId, Math.max(0, p.correctCount - 1));
  }

  private updateLastShown(questionId: string): void {
    const p = this.getProgress(questionId);
    this.updateProgress(questionId, p.correctCount, Date.now());
  }

  private updateProgress(questionId: string, correctCount: number, lastShown?: number): void {
    const current = this.getProgress(questionId);
    const updated = {
      ...this.progress(),
      [questionId]: {
        questionId,
        correctCount,
        lastShown: lastShown ?? current.lastShown,
      },
    };
    this.progress.set(updated);
    this.saveProgress(updated);
  }

  private loadProgress(): Record<string, QuestionProgress> {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  private saveProgress(state: Record<string, QuestionProgress>): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
}

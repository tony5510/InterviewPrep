import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QuizService } from '../../services/quiz.service';
import { AnswerFeedback } from '../../models/quiz.model';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quiz.component.html',
  styleUrl: './quiz.component.scss',
})
export class QuizComponent {
  readonly quiz = inject(QuizService);

  readonly selectedIds = signal<Set<string>>(new Set());
  readonly submitted = signal(false);
  readonly feedback = signal<AnswerFeedback | null>(null);

  readonly isMultiple = computed(() => {
    const q = this.quiz.currentQuestion();
    return q ? q.correctAnswerIds.length > 1 : false;
  });

  readonly progressPercent = computed(() => {
    const q = this.quiz.currentQuestion();
    if (!q) return 0;
    const p = this.quiz.getProgress(q.id);
    return Math.round((p.correctCount / 3) * 100);
  });

  readonly correctCount = computed(() => {
    const q = this.quiz.currentQuestion();
    if (!q) return 0;
    return this.quiz.getProgress(q.id).correctCount;
  });

  toggleAnswer(answerId: string): void {
    if (this.submitted()) return;
    const current = new Set(this.selectedIds());
    if (this.isMultiple()) {
      current.has(answerId) ? current.delete(answerId) : current.add(answerId);
    } else {
      current.clear();
      current.add(answerId);
    }
    this.selectedIds.set(current);
  }

  isSelected(answerId: string): boolean {
    return this.selectedIds().has(answerId);
  }

  isCorrectAnswer(answerId: string): boolean {
    return this.feedback()?.correctAnswerIds.includes(answerId) ?? false;
  }

  getAnswerClass(answerId: string): string {
    if (!this.submitted()) {
      return this.isSelected(answerId) ? 'answer--selected' : '';
    }
    if (this.isCorrectAnswer(answerId)) return 'answer--correct';
    if (this.isSelected(answerId) && !this.isCorrectAnswer(answerId)) return 'answer--wrong';
    return '';
  }

  submit(): void {
    if (this.submitted()) return;
    this.submitted.set(true);
    const result = this.quiz.submitAnswer(Array.from(this.selectedIds()));
    this.feedback.set(result);
  }

  skip(): void {
    if (this.submitted()) return;
    this.submitted.set(true);
    const result = this.quiz.submitAnswer([]);
    this.feedback.set(result);
  }

  next(): void {
    this.selectedIds.set(new Set());
    this.submitted.set(false);
    this.feedback.set(null);
    this.quiz.nextQuestion();
  }

  reset(): void {
    this.selectedIds.set(new Set());
    this.submitted.set(false);
    this.feedback.set(null);
    this.quiz.resetTopic();
  }

  get currentTopicTitle(): string {
    return this.quiz.topics.find(t => t.id === this.quiz.selectedTopicId())?.title ?? '';
  }

  get allLearned(): boolean {
    return this.quiz.learnedCount() === this.quiz.totalCount();
  }
}

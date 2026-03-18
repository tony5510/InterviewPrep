import { Component, inject, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QuizService } from '../../services/quiz.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  readonly quiz = inject(QuizService);

  @Input() mobileOpen = false;
  @Output() closeMenu = new EventEmitter<void>();

  selectTopic(topicId: string): void {
    this.quiz.selectTopic(topicId);
    this.closeMenu.emit();
  }

  resetTopic(topicId: string, event: Event): void {
    event.stopPropagation();
    this.quiz.resetTopicById(topicId);
  }

  hasProgress(topicId: string): boolean {
    return this.getTopicLearnedCount(topicId) > 0;
  }

  getTopicLearnedCount(topicId: string): number {
    return this.quiz.allQuestions
      .filter(q => q.topicId === topicId)
      .filter(q => this.quiz.getProgress(q.id).correctCount >= 3).length;
  }

  getTopicTotalCount(topicId: string): number {
    return this.quiz.allQuestions.filter(q => q.topicId === topicId).length;
  }

  getTopicPercent(topicId: string): number {
    const total = this.getTopicTotalCount(topicId);
    if (total === 0) return 0;
    return Math.round((this.getTopicLearnedCount(topicId) / total) * 100);
  }
}

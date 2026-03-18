import { Component, inject, OnInit, signal } from '@angular/core';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { QuizComponent } from './components/quiz/quiz.component';
import { QuizService } from './services/quiz.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SidebarComponent, QuizComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  private quiz = inject(QuizService);
  readonly mobileMenuOpen = signal(false);

  ngOnInit(): void {
    this.quiz.selectTopic(this.quiz.topics[0].id);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update(v => !v);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}

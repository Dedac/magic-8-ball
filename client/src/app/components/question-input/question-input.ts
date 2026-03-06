import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-question-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './question-input.html',
  styleUrl: './question-input.scss',
})
export class QuestionInputComponent {
  question = '';
  @Output() ask = new EventEmitter<string>();

  onSubmit(): void {
    const q = this.question.trim();
    if (q) {
      this.ask.emit(q);
    }
  }
}

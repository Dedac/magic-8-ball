import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EightBallComponent } from './components/eight-ball/eight-ball';
import { QuestionInputComponent } from './components/question-input/question-input';
import { ModePickerComponent } from './components/mode-picker/mode-picker';
import { EightBallService } from './services/eight-ball.service';
import { ShakeResponse, ResponseSetInfo } from './services/types';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, EightBallComponent, QuestionInputComponent, ModePickerComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  sets: ResponseSetInfo[] = [];
  mode: 'set' | 'ai' = 'set';
  selectedSet = 'classic';
  response: ShakeResponse | null = null;
  shaking = false;
  error = '';

  constructor(private eightBall: EightBallService) {}

  ngOnInit(): void {
    this.eightBall.getSets().subscribe({
      next: (sets) => (this.sets = sets),
      error: () => (this.error = 'Could not load response sets'),
    });
  }

  onAsk(question: string): void {
    this.error = '';
    this.shaking = true;
    this.response = null;

    this.eightBall
      .shake({ question, mode: this.mode, setName: this.selectedSet })
      .subscribe({
        next: (res) => {
          setTimeout(() => {
            this.shaking = false;
            this.response = res;
          }, 1400);
        },
        error: () => {
          this.shaking = false;
          this.error = 'The spirits are unreachable. Try again.';
        },
      });
  }
}

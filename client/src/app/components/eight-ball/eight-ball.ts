import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShakeResponse } from '../../services/types';

@Component({
  selector: 'app-eight-ball',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './eight-ball.html',
  styleUrl: './eight-ball.scss',
})
export class EightBallComponent implements OnChanges {
  @Input() response: ShakeResponse | null = null;
  @Input() shaking = false;
  showAnswer = false;

  ngOnChanges(): void {
    if (this.shaking) {
      this.showAnswer = false;
    } else if (this.response) {
      this.showAnswer = true;
    }
  }
}

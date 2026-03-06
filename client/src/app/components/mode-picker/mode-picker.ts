import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ResponseSetInfo } from '../../services/types';

@Component({
  selector: 'app-mode-picker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mode-picker.html',
  styleUrl: './mode-picker.scss',
})
export class ModePickerComponent {
  @Input() sets: ResponseSetInfo[] = [];
  @Input() mode: 'set' | 'ai' = 'set';
  @Input() selectedSet = 'classic';

  @Output() modeChange = new EventEmitter<'set' | 'ai'>();
  @Output() selectedSetChange = new EventEmitter<string>();

  onModeChange(newMode: 'set' | 'ai'): void {
    this.modeChange.emit(newMode);
  }

  onSetChange(setName: string): void {
    this.selectedSetChange.emit(setName);
  }
}

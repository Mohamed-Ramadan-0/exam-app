import { Component, input, model } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stepper',
  imports: [CommonModule],
  templateUrl: './stepper.html',
  styleUrl: './stepper.scss'
})
export class Stepper {
  /** @description Total number of steps */
  readonly stepsCount = input<number>(4);
  
  /** @description Active step index (0-based) */
  readonly activeIndex = model<number>(0);
  
  get stepsArray() {
    return Array.from({ length: this.stepsCount() }, (_, i) => i);
  }
}

import { Component, input, output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { NgClass } from '@angular/common';

/**
 * @description Shared UI Component for Primary Buttons
 */
@Component({
  selector: 'app-primary-button',
  imports: [ButtonModule, NgClass],
  templateUrl: './primary-button.html',
  styleUrl: './primary-button.scss'
})
export class PrimaryButton {
  /** @description Button label */
  readonly label = input<string>('Submit');
  
  /** @description Button variant */
  readonly variant = input<'solid' | 'outlined'>('solid');
  
  /** @description Optional icon */
  readonly icon = input<string | undefined>();
  
  /** @description Icon position */
  readonly iconPos = input<'left' | 'right' | 'top' | 'bottom'>('left');
  
  /** @description Button disabled state */
  readonly disabled = input<boolean>(false);
  
  /** @description Button click event emitter */
  readonly onClick = output<void>();

  /**
   * @description Handles the click event
   */
  handleClick(): void {
    if (!this.disabled()) {
      this.onClick.emit();
    }
  }
}

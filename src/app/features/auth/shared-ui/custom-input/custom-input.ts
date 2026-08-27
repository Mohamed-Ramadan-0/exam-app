import { Component, input, forwardRef } from '@angular/core';
import { FormsModule, NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { NgClass, NgIf } from '@angular/common';

/**
 * @description Smart Component for Custom Input fields
 * Supports both text and password with toggle mask
 */
@Component({
  selector: 'app-custom-input',
  imports: [FormsModule, InputTextModule, PasswordModule, NgClass, NgIf],
  templateUrl: './custom-input.html',
  styleUrl: './custom-input.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CustomInput),
      multi: true
    }
  ]
})
export class CustomInput implements ControlValueAccessor {
  /** @description The type of input: text or password */
  readonly type = input<'text' | 'password'>('text');
  
  /** @description Placeholder text */
  readonly placeholder = input<string>('');
  
  /** @description Label for the input */
  readonly label = input<string>('');

  /** @description Error state to apply red borders */
  readonly hasError = input<boolean>(false);
  
  /** @description Whether the field is required (adds red asterisk) */
  readonly isRequired = input<boolean>(false);
  
  /** @description Error message to display */
  readonly errorMessage = input<string>('');
  
  value = '';
  isDisabled = false;

  onChange: any = () => {};
  onTouched: any = () => {};

  writeValue(val: any): void {
    this.value = val;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }

  onModelChange(val: string): void {
    this.value = val;
    this.onChange(val);
  }
}

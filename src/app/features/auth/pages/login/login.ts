import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CustomInput } from '../../shared-ui/custom-input/custom-input';
import { PrimaryButton } from '../../shared-ui/primary-button/primary-button';
import { RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';

/**
 * @description Smart Component for Login Page
 */
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CustomInput, PrimaryButton, RouterLink, NgIf],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  /** @description Reactive form group for login */
  loginForm: FormGroup;
  
  /** @description Loading state for submit button */
  isLoading = signal<boolean>(false);
  
  /** @description Global error state */
  showGlobalError = signal<boolean>(false);

  constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]]
    });
  }

  /**
   * @description Handles form submission
   */
  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.showGlobalError.set(true);
      return;
    }
    this.showGlobalError.set(false);
    this.isLoading.set(true);
    // Simulate API call
    setTimeout(() => {
      this.isLoading.set(false);
      console.log('Login success:', this.loginForm.value);
    }, 1000);
  }

  /**
   * @description Checks if a field has an error
   * @param field The form control name
   * @returns boolean indicating error presence
   */
  hasError(field: string): boolean {
    const control = this.loginForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}

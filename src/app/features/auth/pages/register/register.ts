import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CustomInput } from '../../shared-ui/custom-input/custom-input';
import { PrimaryButton } from '../../shared-ui/primary-button/primary-button';
import { Stepper } from '../../shared-ui/stepper/stepper';
import { RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { ButtonModule } from 'primeng/button';

/**
 * @description Smart Component for Registration Page
 * Uses Stepper for multi-step signup process
 */
@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, CustomInput, PrimaryButton, Stepper, RouterLink, NgIf, ButtonModule],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register {
  /** @description Reactive form group for registration */
  registerForm: FormGroup;
  
  /** @description Active step for the stepper */
  currentStep = signal<number>(0);
  
  /** @description Loading state */
  isLoading = signal<boolean>(false);
  
  /** @description Steps configuration */
  steps = [
    { label: 'Email' },
    { label: 'Verify OTP' },
    { label: 'User Info' },
    { label: 'Password' }
  ];

  constructor(private fb: FormBuilder) {
    this.registerForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      otp: [''], // Simple control for OTP for now
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      username: ['', Validators.required],
      phone: [''],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    });
  }

  /**
   * @description Move to next step
   */
  nextStep(): void {
    if (this.currentStep() < this.steps.length - 1) {
      this.currentStep.update(v => v + 1);
    }
  }
  
  /**
   * @description Move to previous step
   */
  prevStep(): void {
    if (this.currentStep() > 0) {
      this.currentStep.update(v => v - 1);
    }
  }

  /**
   * @description Handles form submission
   */
  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }
    this.isLoading.set(true);
    setTimeout(() => {
      this.isLoading.set(false);
      console.log('Registration success:', this.registerForm.value);
    }, 1000);
  }

  /**
   * @description Checks if a field has an error
   * @param field The form control name
   * @returns boolean indicating error presence
   */
  hasError(field: string): boolean {
    const control = this.registerForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}

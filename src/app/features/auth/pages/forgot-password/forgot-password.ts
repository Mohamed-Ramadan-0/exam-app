import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { CustomInput } from '../../shared-ui/custom-input/custom-input';
import { PrimaryButton } from '../../shared-ui/primary-button/primary-button';
import { RouterLink, Router } from '@angular/router';
import { NgIf } from '@angular/common';



/**
 * @description Smart Component for Forgot Password Page
 */
@Component({
  selector: 'app-forgot-password',
  imports: [ReactiveFormsModule, CustomInput, PrimaryButton, RouterLink, NgIf],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.scss'
})
export class ForgotPassword {
  /** @description Reactive form group for forgot password */
  forgotForm: FormGroup;
  
  /** @description Current step (0=Email, 1=Success, 2=Reset) */
  currentStep = signal<number>(0);
  
  /** @description Loading state */
  isLoading = signal<boolean>(false);

  constructor(private fb: FormBuilder, private router: Router) {
    this.forgotForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  /**
   * @description Handles form submission for Email step
   */
  onSubmitEmail(): void {
    const emailControl = this.forgotForm.get('email');
    if (emailControl?.invalid) {
      emailControl.markAsTouched();
      return;
    }
    this.isLoading.set(true);
    setTimeout(() => {
      this.isLoading.set(false);
      this.currentStep.set(1); // Go to Success
    }, 1000);
  }



  /**
   * @description For demo purposes: move to reset screen
   */
  demoGoToReset(): void {
    this.router.navigate(['/auth/reset-password']);
  }

  /**
   * @description Checks if a field has an error
   * @param field The form control name
   * @returns boolean indicating error presence
   */
  hasError(field: string): boolean {
    const control = this.forgotForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}

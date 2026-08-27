import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { CustomInput } from '../../shared-ui/custom-input/custom-input';
import { PrimaryButton } from '../../shared-ui/primary-button/primary-button';
import { RouterLink, Router } from '@angular/router';
import { NgIf } from '@angular/common';

function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('newPassword');
  const confirmPassword = control.get('confirmPassword');
  
  if (password && confirmPassword && password.value !== confirmPassword.value) {
    return { passwordMismatch: true };
  }
  return null;
}

@Component({
  imports: [ReactiveFormsModule, CustomInput, PrimaryButton, RouterLink, NgIf],
  selector: 'app-reset-password',
  styleUrl: './reset-password.scss',
  templateUrl: './reset-password.html',
})
export class ResetPassword {
  resetForm: FormGroup;
  isLoading = signal<boolean>(false);

  constructor(private fb: FormBuilder, private router: Router) {
    this.resetForm = this.fb.group({
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: passwordMatchValidator });
  }

  onSubmitReset(): void {
    if (this.resetForm.invalid) {
      this.resetForm.markAllAsTouched();
      return;
    }
    this.isLoading.set(true);
    setTimeout(() => {
      this.isLoading.set(false);
      this.router.navigate(['/auth/login']);
    }, 1000);
  }

  hasError(field: string): boolean {
    const control = this.resetForm.get(field);
    const isInvalid = !!(control && control.invalid && (control.dirty || control.touched));
    
    if (field === 'confirmPassword') {
      const hasMismatch = this.resetForm.hasError('passwordMismatch') && !!(control && (control.dirty || control.touched));
      return isInvalid || hasMismatch;
    }
    
    return isInvalid;
  }
}

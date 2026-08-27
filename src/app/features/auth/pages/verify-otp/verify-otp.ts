import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PrimaryButton } from '../../shared-ui/primary-button/primary-button';
import { RouterLink, Router } from '@angular/router';
import { InputOtpModule } from 'primeng/inputotp';

/**
 * @description Smart Component for Verify OTP Page
 */
@Component({
  selector: 'app-verify-otp',
  imports: [FormsModule, PrimaryButton, InputOtpModule],
  templateUrl: './verify-otp.html',
  styleUrl: './verify-otp.scss'
})
export class VerifyOtp {
  /** @description The OTP value entered by the user */
  otp = signal<string>('');
  
  /** @description Loading state */
  isLoading = signal<boolean>(false);

  constructor(private router: Router) {}

  /**
   * @description Handles OTP verification submission
   */
  onSubmit(): void {
    if (this.otp().length !== 6) return;
    this.isLoading.set(true);
    setTimeout(() => {
      this.isLoading.set(false);
      this.router.navigate(['/auth/login']);
    }, 1000);
  }
}

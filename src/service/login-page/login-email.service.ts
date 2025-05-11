import { LoginErrorHandlingService } from '../../service/login-page/login-error.service.ts';
import type { LoginEmailComponent } from '../../components/login-page/login-email.component';

export class EmailValidationService {
  private emailInput: LoginEmailComponent;

  constructor(emailInput: LoginEmailComponent) {
    this.emailInput = emailInput;
  }

  public validateEmail(): boolean {
    const email = this.emailInput.getValue().trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!/^[A-Za-z0-9@._-]+$/.test(email)) {
      this.setError('The email must be in English layout.');
      return false;
    }

    if (!email) {
      this.setError('The email cannot be empty');
      return false;
    }

    if (!email.includes('@')) {
      this.setError("The email must contain the '@' symbol.");
      return false;
    }

    const domain = email.split('@')[1];
    if (!domain || !domain.includes('.')) {
      this.setError('The email must contain a domain name.');
      return false;
    }

    if (!emailRegex.test(email)) {
      this.setError('Invalid email format.');
      return false;
    }
    this.clearError();
    return true;
  }

  private setError(message: string): void {
    LoginErrorHandlingService.setErrorMessage(
      this.emailInput.emailInput,
      this.emailInput.error,
      message
    );
  }
  private clearError(): void {
    LoginErrorHandlingService.clearErrorMessage(
      this.emailInput.emailInput,
      this.emailInput.error
    );
  }
}

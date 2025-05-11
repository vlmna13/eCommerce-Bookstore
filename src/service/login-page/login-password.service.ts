import { LoginErrorHandlingService } from '../../service/login-page/login-error.service.ts';
import type { LoginPasswordComponent } from '../../components/login-page/login-password.component';

export class PasswordValidationService {
  private passwordInput: LoginPasswordComponent;

  constructor(passwordInput: LoginPasswordComponent) {
    this.passwordInput = passwordInput;
  }

  public validatePassword(): boolean {
    const password = this.passwordInput.getValue().trim();
    if (!/^[A-Za-z0-9!@#$%^&*]+$/.test(password)) {
      this.setError('The password must be in English layout.');
      return false;
    }

    if (!password) {
      this.setError('The password cannot be empty.');
      return false;
    }

    if (password.length < 8) {
      this.setError('The password must be at least 8 characters long.');
      return false;
    }

    if (!/[A-Z]/.test(password)) {
      this.setError('The password must contain at least one capital letter.');
      return false;
    }

    if (!/[0-9]/.test(password)) {
      this.setError('The password must contain at least one digit.');
      return false;
    }

    if (!/[!@#$%^&*]/.test(password)) {
      this.setError(
        'The password must contain at least one special character (!@#$%^&*).'
      );
      return false;
    }

    this.clearError();
    return true;
  }

  public togglePasswordVisibility(): void {
    const isChecked = this.passwordInput.toggleCheckbox.isChecked();
    const inputNode = this.passwordInput.passwordlInput.getNode();
    if (inputNode instanceof HTMLInputElement) {
      inputNode.setAttribute('type', isChecked ? 'text' : 'password');
    }
    this.passwordInput.toggleCheckbox.setLabelText(
      isChecked ? 'Hide password' : 'Show password'
    );
  }

  private setError(message: string): void {
    LoginErrorHandlingService.setErrorMessage(
      this.passwordInput.passwordlInput,
      this.passwordInput.error,
      message
    );
  }

  private clearError(): void {
    LoginErrorHandlingService.clearErrorMessage(
      this.passwordInput.passwordlInput,
      this.passwordInput.error
    );
  }
}

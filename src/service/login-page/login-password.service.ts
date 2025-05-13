import { LoginErrorHandlingService } from '../../service/login-page/login-error.service.ts';
import type { LoginPasswordComponent } from '../../components/login-page/login-password.component';

const DIGIT_REGEX = /[0-9]/;
const CAPITAL_LETTER_REGEX = /[A-Z]/;
const ENGLISH_LAYOUT_REGEX = /^[A-Za-z0-9!@#$%^&*]+$/;
const MIN_PASSWORD_LENGTH = 8;

export enum PasswordValidationErrors {
  EMPTY_PASSWORD = 'The password cannot be empty.',
  INVALID_LAYOUT = 'The password must be in English layout.',
  MIN_LENGTH = 'The password must be at least 8 characters long.',
  MISSING_CAPITAL_LETTER = 'The password must contain at least one capital letter.',
  MISSING_DIGIT = 'The password must contain at least one digit.',
  MISSING_SPECIAL_CHAR = 'The password must contain at least one special character (!@#$%^&*).',
}

export class PasswordValidationService {
  private passwordInput: LoginPasswordComponent;

  constructor(passwordInput: LoginPasswordComponent) {
    this.passwordInput = passwordInput;
  }

  public validatePassword(): boolean {
    const password = this.passwordInput.getValue().trim();
    if (!ENGLISH_LAYOUT_REGEX.test(password)) {
      this.setError('The password must be in English layout.');
      return false;
    }

    if (!password) {
      this.setError('The password cannot be empty.');
      return false;
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
      this.setError('The password must be at least 8 characters long.');
      return false;
    }

    if (!CAPITAL_LETTER_REGEX.test(password)) {
      this.setError('The password must contain at least one capital letter.');
      return false;
    }

    if (!DIGIT_REGEX.test(password)) {
      this.setError('The password must contain at least one digit.');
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

import type { InputFieldView } from '../../shared/input-field.view';

const DIGIT_REGEX = /[0-9]/;
const CAPITAL_LETTER_REGEX = /[A-Z]/;
const MIN_PASSWORD_LENGTH = 8;
const ENGLISH_LAYOUT_REGEX = /^[A-Za-z0-9!@#$%^&*]+$/;

export class PasswordValidationService {
  private passwordInput: InputFieldView;

  constructor(passwordInput: InputFieldView) {
    this.passwordInput = passwordInput;
    this.passwordInput.onInput(() => {
      this.validatePassword();
    });
  }

  public validatePassword(): boolean {
    const password = this.passwordInput.getInputNode().value.trim();

    if (!ENGLISH_LAYOUT_REGEX.test(password)) {
      this.passwordInput.setError('The password must be in English layout.');
      return false;
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
      this.passwordInput.setError(
        'The password must be at least 8 characters long.'
      );
      return false;
    }

    if (!CAPITAL_LETTER_REGEX.test(password)) {
      this.passwordInput.setError(
        'The password must contain at least one capital letter.'
      );
      return false;
    }

    if (!DIGIT_REGEX.test(password)) {
      this.passwordInput.setError(
        'The password must contain at least one digit.'
      );
      return false;
    }

    this.passwordInput.setError(null);
    return true;
  }
}

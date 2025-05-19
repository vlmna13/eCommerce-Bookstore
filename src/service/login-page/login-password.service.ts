import type { InputFieldView } from '../../shared/input-field.view';

export class PasswordValidationService {
  private passwordInput: InputFieldView;
  private passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  constructor(passwordInput: InputFieldView) {
    this.passwordInput = passwordInput;
    this.passwordInput.onInput(() => {
      this.validatePassword();
    });
  }

  public validatePassword(): boolean {
    const password = this.passwordInput.getInputNode().value;
    if (password.startsWith(' ') || password.endsWith(' ')) {
      {
        this.passwordInput.setError(
          'Password cannot start or end with a space.'
        );
        return false;
      }
    }
    if (!this.passwordRegex.test(password)) {
      this.passwordInput.setError(
        'The password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, and one digit.'
      );
      return false;
    }

    this.passwordInput.setError(null);
    return true;
  }
}

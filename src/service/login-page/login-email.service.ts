import type { InputFieldView } from '../../shared/input-field.view';

export class EmailValidationService {
  private emailInput: InputFieldView;
  private emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  constructor(emailInput: InputFieldView) {
    this.emailInput = emailInput;
    this.emailInput.onInput(() => {
      this.validateEmail();
    });
  }
  public validateEmail(): boolean {
    const email = this.emailInput.getInputNode().value.trim();

    if (!email) {
      this.emailInput.setError('Email address cannot be empty.');
      return false;
    }

    if (email.includes(' ')) {
      this.emailInput.setError('The email must not contain spaces.');
      return false;
    }

    if (!this.emailRegex.test(email)) {
      this.emailInput.setError(
        'Invalid email format. Please enter a valid email (e.g., user@example.com).'
      );
      return false;
    }

    this.emailInput.setError(null);
    return true;
  }
}

import type { InputFieldView } from '../../shared/input-field.view';

const ENGLISH_LAYOUT_REGEX = /^[A-Za-z0-9!@#$%^&*().]+$/;

export class EmailValidationService {
  private emailInput: InputFieldView;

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
    if (!ENGLISH_LAYOUT_REGEX.test(email)) {
      this.emailInput.setError('The email must be written in English.');
      return false;
    }

    if (!email.includes('@')) {
      this.emailInput.setError("The email must contain the '@' symbol.");
      return false;
    }
    const domain = email.split('@')[1];
    if (
      !domain ||
      !domain.includes('.') ||
      domain.split('.').pop()?.length === 0
    ) {
      this.emailInput.setError(
        'The email must contain a valid domain name (e.g., example.com).'
      );
      return false;
    }
    this.emailInput.setError(null);
    return true;
  }
}

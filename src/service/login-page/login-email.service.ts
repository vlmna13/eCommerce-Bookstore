import type { InputFieldView } from '../../shared/input-field.view';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

    if (!EMAIL_REGEX.test(email)) {
      this.emailInput.setError('The email must be in English layout.');
      return false;
    }

    if (!email.includes('@')) {
      this.emailInput.setError("The email must contain the '@' symbol.");
      return false;
    }

    const domain = email.split('@')[1];
    if (!domain || !domain.includes('.')) {
      this.emailInput.setError('The email must contain a domain name.');
      return false;
    }

    this.emailInput.setError(null);
    return true;
  }
}

import type { LoginEmailComponent } from '../../components/login-page/login-email.component';
import type { LoginPasswordComponent } from '../../components/login-page/login-password.component';
import type { LoginButtonComponent } from '../../components/login-page/login-button.component';
import '../../components/login-page/styles.css';

export class LoginValidationService {
  private emailInput: LoginEmailComponent;
  private passwordInput: LoginPasswordComponent;
  private loginButton: LoginButtonComponent;

  constructor(
    emailInput: LoginEmailComponent,
    passwordInput: LoginPasswordComponent,
    loginButton: LoginButtonComponent
  ) {
    this.emailInput = emailInput;
    this.passwordInput = passwordInput;
    this.loginButton = loginButton;
    this.emailInput.getNode().addEventListener('input', this.validateForm);
    this.passwordInput.getNode().addEventListener('input', this.validateForm);
  }
  private validateForm = (): void => {
    const isEmailValid = this.validateEmail();
    const isPasswordValid = this.validatePassword();

    if (isEmailValid && isPasswordValid) {
      this.loginButton.enable();
    } else {
      this.loginButton.disable();
    }
  };

  private validateEmail = (): boolean => {
    const email = this.emailInput.getValue().trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      this.emailInput.setErrorMessage('The email cannot be empty');
      return false;
    }

    if (!/^[A-Za-z0-9@._-]+$/.test(email)) {
      this.emailInput.setErrorMessage('The email must be in English layout.');
      return false;
    }

    if (!email.includes('@')) {
      this.emailInput.setErrorMessage("The email must contain the '@' symbol.");
      return false;
    }

    const domain = email.split('@')[1];
    if (!domain || !domain.includes('.')) {
      this.emailInput.setErrorMessage('The email must contain a domain name.');
      return false;
    }

    if (!emailRegex.test(email)) {
      this.emailInput.setErrorMessage('Invalid email format.');
      return false;
    }

    this.emailInput.clearErrorMessage();
    return true;
  };

  private validatePassword = (): boolean => {
    const password = this.passwordInput.getValue().trim();

    if (!/^[A-Za-z0-9!@#$%^&*]+$/.test(password)) {
      this.passwordInput.setErrorMessage(
        'The password must be in English layout.'
      );
      return false;
    }

    if (!password) {
      this.passwordInput.setErrorMessage('The password cannot be empty.');
      return false;
    }

    if (password.length < 8) {
      this.passwordInput.setErrorMessage(
        'The password must be at least 8 characters long.'
      );
      return false;
    }

    if (!/[A-Z]/.test(password)) {
      this.passwordInput.setErrorMessage(
        'The password must contain at least one capital letter.'
      );
      return false;
    }

    if (!/[0-9]/.test(password)) {
      this.passwordInput.setErrorMessage(
        'The password must contain at least one digit.'
      );
      return false;
    }

    if (!/[!@#$%^&*]/.test(password)) {
      this.passwordInput.setErrorMessage(
        'The password must contain at least one special character (!@#$%^&*).'
      );
      return false;
    }

    this.passwordInput.clearErrorMessage();
    return true;
  };
}

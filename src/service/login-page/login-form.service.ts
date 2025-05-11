import '../../components/login-page/styles.css';

import { EmailValidationService } from './login-email.service';
import { PasswordValidationService } from './login-password.service';
import type { LoginButtonComponent } from '../../components/login-page/login-button.component';
import type { LoginEmailComponent } from '../../components/login-page/login-email.component';
import type { LoginPasswordComponent } from '../../components/login-page/login-password.component';

export class LoginValidationService {
  private emailValidation: EmailValidationService;
  private passwordValidation: PasswordValidationService;
  private loginButton: LoginButtonComponent;

  constructor(
    emailInput: LoginEmailComponent,
    passwordInput: LoginPasswordComponent,
    loginButton: LoginButtonComponent
  ) {
    this.emailValidation = new EmailValidationService(emailInput);
    this.passwordValidation = new PasswordValidationService(passwordInput);
    this.loginButton = loginButton;

    emailInput.getNode().addEventListener('input', this.validateForm);
    passwordInput.getNode().addEventListener('input', this.validateForm);
    passwordInput.toggleCheckbox.getNode().addEventListener('change', () => {
      this.passwordValidation.togglePasswordVisibility();
    });
  }

  private validateForm = (): void => {
    const isEmailValid = this.emailValidation.validateEmail();
    const isPasswordValid = this.passwordValidation.validatePassword();

    if (isEmailValid && isPasswordValid) {
      this.loginButton.enable();
    } else {
      this.loginButton.disable();
    }
  };
}

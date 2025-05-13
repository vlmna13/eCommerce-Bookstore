import type { InputFieldView } from '../../shared/input-field.view';
import { EmailValidationService } from './login-email.service';
import { PasswordValidationService } from './login-password.service';
import type { LoginButtonComponent } from '../../components/login-page/login-button.component';
import '../../components/login-page/login-form.css';

export class LoginFormService {
  private emailValidationService: EmailValidationService;
  private passwordValidationService: PasswordValidationService;
  private loginButton: LoginButtonComponent;

  private isEmailValid = false;
  private isPasswordValid = false;

  constructor(
    emailInput: InputFieldView,
    passwordInput: InputFieldView,
    loginButton: LoginButtonComponent
  ) {
    this.emailValidationService = new EmailValidationService(emailInput);
    this.passwordValidationService = new PasswordValidationService(
      passwordInput
    );
    this.loginButton = loginButton;
    emailInput.onInput(() => {
      this.isEmailValid = this.emailValidationService.validateEmail();
      this.updateButtonState();
    });

    passwordInput.onInput(() => {
      this.isPasswordValid = this.passwordValidationService.validatePassword();
      this.updateButtonState();
    });
  }

  private updateButtonState(): void {
    if (this.isEmailValid && this.isPasswordValid) {
      this.loginButton.enable();
    } else {
      this.loginButton.disable();
    }
  }
}

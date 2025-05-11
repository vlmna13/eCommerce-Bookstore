import { LoginValidationService } from '../../service/login-page/login-form.service';
import BaseComponent from '../../shared/base-component';
import { LoginButtonComponent } from './login-button.component';
import { LoginEmailComponent } from './login-email.component';
import { LoginPasswordComponent } from './login-password.component';

export class LoginFormComponent extends BaseComponent<'form'> {
  private emailInput: LoginEmailComponent;
  private passwordInput: LoginPasswordComponent;
  private loginButton: LoginButtonComponent;
  private validationService: LoginValidationService;

  constructor(parentNode: HTMLElement) {
    super({
      parentNode,
      tag: 'form',
      className: ['login-form'],
    });

    // Создаём компоненты
    this.emailInput = new LoginEmailComponent(this.getNode());
    this.passwordInput = new LoginPasswordComponent(this.getNode());
    this.loginButton = new LoginButtonComponent(this.getNode());

    // Создаём сервис для валидации
    this.validationService = new LoginValidationService(
      this.emailInput,
      this.passwordInput,
      this.loginButton
    );
    this.getNode().addEventListener('submit', this.handleSubmit);
  }

  private handleSubmit = (event: Event): void => {
    event.preventDefault();

    const email = this.emailInput.getValue();
    const password = this.passwordInput.getValue();

    if (this.validationService) {
      console.log('Sending registration request:', { email, password });
      // реализация отправки запроса
    }
  };
}

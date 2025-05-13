import BaseComponent from '../../shared/base-component';
import { LoginButtonComponent } from './login-button.component';
import { InputFieldView } from '../../shared/input-field.view';
import { ToggleCheckboxComponent } from '../../shared/checkbox.component';
import { LoginFormService } from '../../service/login-page/login-form.service';
import './login-form.css';

export class LoginFormComponent extends BaseComponent<'form'> {
  private emailInput: InputFieldView;
  private passwordInput: InputFieldView;
  private loginButton: LoginButtonComponent;
  private toggleCheckbox: ToggleCheckboxComponent;

  constructor(parentNode: HTMLElement) {
    super({
      parentNode,
      tag: 'form',
      className: ['login-form'],
    });

    this.emailInput = new InputFieldView('Email', 'Enter your email', 'email');
    this.getNode().append(this.emailInput.getNode());

    this.passwordInput = new InputFieldView(
      'Password',
      'Enter your password',
      'password'
    );
    this.getNode().append(this.passwordInput.getNode());

    this.toggleCheckbox = new ToggleCheckboxComponent(
      this.getNode(),
      'Show password',
      () => this.togglePasswordVisibility()
    );
    this.getNode().append(this.toggleCheckbox.getNode());
    this.loginButton = new LoginButtonComponent(this.getNode());
    new LoginFormService(this.emailInput, this.passwordInput, this.loginButton);
    this.getNode().addEventListener('submit', this.handleSubmit);
  }

  private togglePasswordVisibility(): void {
    const passwordInputNode = this.passwordInput.getInputNode();
    const isChecked = this.toggleCheckbox.isChecked();
    passwordInputNode.setAttribute('type', isChecked ? 'text' : 'password');
  }

  private handleSubmit = (event: Event): void => {
    event.preventDefault();

    const email = this.emailInput.getInputNode().value.trim();
    const password = this.passwordInput.getInputNode().value.trim();

    console.log('Sending login request:', { email, password });
    // Реализация отправки запроса
  };
}

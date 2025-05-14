import BaseComponent from '../../shared/base-component';
import { LoginButtonComponent } from './login-button.component';
import { InputFieldView } from '../../shared/input-field.view';
import { ToggleCheckboxComponent } from '../../shared/checkbox.component';
import { LoginFormService } from '../../service/login-page/login-form.service';
import './login-form.css';
import { FormHeaderView } from '../../shared/form-header.view';
import RegistrationLinkService from '../../service/login-page/registration-link.service';

export class LoginFormComponent extends BaseComponent<'form'> {
  private emailInput: InputFieldView;
  private passwordInput: InputFieldView;
  private loginButton: LoginButtonComponent;
  private toggleCheckbox: ToggleCheckboxComponent;
  private loginHeader: FormHeaderView;

  constructor(parentNode: HTMLElement) {
    super({
      parentNode,
      tag: 'form',
      className: ['login-form'],
    });

    this.loginHeader = new FormHeaderView({
      title: 'Sign in',
      subtitle: 'If you don’t have an account register you can ',
      linkText: 'Register here!',
      linkHref: 'registration',
    });
    this.getNode().append(this.loginHeader.getNode());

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
    new RegistrationLinkService(this.loginHeader);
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

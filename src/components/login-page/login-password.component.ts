import BaseComponent from '../../shared/base-component';
import { ToggleCheckboxComponent } from './login-checkbox.component';
import { LoginErrorComponent } from './login-error.component';

export class LoginPasswordComponent extends BaseComponent<'div'> {
  public error: LoginErrorComponent;
  public passwordlInput: BaseComponent<'input'>;
  public toggleCheckbox: ToggleCheckboxComponent;

  constructor(parentNode: HTMLElement) {
    super({
      parentNode,
      tag: 'div',
      className: ['password-input-container'],
    });

    this.passwordlInput = new BaseComponent<'input'>({
      parentNode: this.getNode(),
      tag: 'input',
      className: ['login-input', 'password-input'],
    });

    this.passwordlInput.getNode().setAttribute('type', 'password');
    this.passwordlInput.getNode().setAttribute('placeholder', 'Enter password');
    this.error = new LoginErrorComponent(this.getNode());
    this.toggleCheckbox = new ToggleCheckboxComponent(
      this.getNode(),
      'Show password',
      () => {
        // логика переключения видимости будет делегирована в сервис
      }
    );
  }

  public getValue(): string {
    return this.passwordlInput.getNode().value.trim();
  }
}

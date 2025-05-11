import BaseComponent from '../../shared/base-component';
import { LoginErrorComponent } from './login-error.component';

export class LoginPasswordComponent extends BaseComponent<'div'> {
  private error: LoginErrorComponent;
  private passwordlInput: BaseComponent<'input'>;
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
  }

  public getValue(): string {
    return this.passwordlInput.getNode().value.trim();
  }

  public setErrorMessage(message: string): void {
    this.error.setErrorMessage(message);
    this.passwordlInput.getNode().classList.add('input-error');
  }

  public clearErrorMessage(): void {
    this.error.clearErrorMessage();
    this.passwordlInput.getNode().classList.remove('input-error');
  }
}

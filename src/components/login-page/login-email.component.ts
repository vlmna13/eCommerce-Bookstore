import BaseComponent from '../../shared/base-component';
import { LoginErrorComponent } from './login-error.component';

export class LoginEmailComponent extends BaseComponent<'div'> {
  public emailInput: BaseComponent<'input'>;
  public error: LoginErrorComponent;

  constructor(parentNode: HTMLElement) {
    super({
      parentNode,
      tag: 'div',
      className: ['email-input-container'],
    });

    this.emailInput = new BaseComponent<'input'>({
      parentNode: this.getNode(),
      tag: 'input',
      className: ['login-input', 'email-input'],
    });

    this.emailInput.getNode().setAttribute('type', 'email');
    this.emailInput.getNode().setAttribute('placeholder', 'Enter email');
    this.error = new LoginErrorComponent(this.getNode());
  }

  public getValue(): string {
    return this.emailInput.getNode().value.trim();
  }
}

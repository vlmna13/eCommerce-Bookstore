import BaseComponent from '../../shared/base-component';
import { LoginErrorComponent } from './login-error.component';

export class LoginEmailComponent extends BaseComponent<'div'> {
  private emailInput: BaseComponent<'input'>;
  private error: LoginErrorComponent;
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

  public setErrorMessage(message: string): void {
    this.error.setErrorMessage(message);
    this.emailInput.getNode().classList.add('input-error');
  }

  public clearErrorMessage(): void {
    this.error.clearErrorMessage();
    this.emailInput.getNode().classList.remove('input-error');
  }
}

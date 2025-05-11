import BaseComponent from '../../shared/base-component';

export class LoginErrorComponent extends BaseComponent<'p'> {
  constructor(parentNode: HTMLElement) {
    super({
      parentNode,
      tag: 'p',
      className: ['login-error'],
      content: '',
    });
  }

  public setErrorMessage(message: string): void {
    this.getNode().textContent = message;
  }

  public clearErrorMessage(): void {
    this.getNode().textContent = '';
  }
}

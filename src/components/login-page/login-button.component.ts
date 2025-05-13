import BaseComponent from '../../shared/base-component';

export class LoginButtonComponent extends BaseComponent<'button'> {
  constructor(parentNode: HTMLElement) {
    super({
      parentNode,
      tag: 'button',
      className: ['login-btn'],
      content: 'Login',
    });

    this.getNode().setAttribute('type', 'submit');
    this.disable();
  }

  public enable(): void {
    this.getNode().disabled = false;
    this.getNode().classList.remove('disabled');
  }

  public disable(): void {
    this.getNode().disabled = true;
    this.getNode().classList.add('disabled');
  }
}

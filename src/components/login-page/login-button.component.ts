import BaseComponent from '../../shared/base-component';
import './login-form.css';
export class LoginButtonComponent extends BaseComponent<'button'> {
  constructor(parentNode: HTMLElement) {
    super({
      parentNode,
      tag: 'button',
      className: ['form-submit'],
      content: 'Login',
    });

    this.getNode().setAttribute('type', 'submit');
    this.getNode().disabled = true;
  }

  public enable(): void {
    this.getNode().disabled = false;
  }

  public disable(): void {
    this.getNode().disabled = true;
  }
}

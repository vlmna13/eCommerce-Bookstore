import BaseComponent from '../../shared/base-component';

export class SubmitButtonView extends BaseComponent<'button'> {
  constructor() {
    super({
      tag: 'button',
      className: ['form-submit'],
      content: 'Register',
    });

    this.getNode().type = 'submit';
    this.getNode().disabled = true;
  }

  public enable(): void {
    this.getNode().disabled = false;
  }

  public disable(): void {
    this.getNode().disabled = true;
  }
}

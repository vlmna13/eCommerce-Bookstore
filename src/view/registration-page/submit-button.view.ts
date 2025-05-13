import BaseComponent from '../../shared/base-component';

export class SubmitButtonView extends BaseComponent<'button'> {
  constructor() {
    super({
      tag: 'button',
      className: ['form-submit'],
      content: 'Register',
    });

    this.getNode().type = 'submit';
  }
}

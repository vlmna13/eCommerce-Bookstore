import BaseComponent from '../../shared/base-component';

export class SubmitButtonView extends BaseComponent<'button'> {
  constructor(label: string) {
    super({
      tag: 'button',
      className: ['form-submit'],
      content: label,
    });

    this.getNode().type = 'submit';
  }
}

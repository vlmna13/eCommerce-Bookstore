import BaseComponent from '../../shared/base-component';

export class InputFieldView extends BaseComponent<'div'> {
  constructor(label: string, placeholder: string, type: string) {
    super({
      tag: 'div',
      className: ['form-field'],
    });

    const labelView = new BaseComponent<'label'>({
      tag: 'label',
      className: ['form-label'],
      content: label,
    });

    const inputView = new BaseComponent<'input'>({
      tag: 'input',
      className: ['form-input'],
    });

    inputView.getNode().type = type;
    inputView.getNode().placeholder = placeholder;

    this.getNode().append(labelView.getNode(), inputView.getNode());
  }
}

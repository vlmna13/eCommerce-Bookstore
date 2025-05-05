import BaseComponent from '../../shared/base-component';

export class SelectFieldView extends BaseComponent<'div'> {
  constructor(label: string, options: string[]) {
    super({
      tag: 'div',
      className: ['form-field'],
    });

    const labelView = new BaseComponent<'label'>({
      tag: 'label',
      className: ['form-label'],
      content: label,
    });

    const selectView = new BaseComponent<'select'>({
      tag: 'select',
      className: ['form-select'],
    });

    options.forEach((option) => {
      const optionView = new BaseComponent<'option'>({
        tag: 'option',
        className: [],
        content: option,
      });
      selectView.getNode().append(optionView.getNode());
    });

    this.getNode().append(labelView.getNode(), selectView.getNode());
  }
}

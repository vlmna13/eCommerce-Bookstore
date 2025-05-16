import BaseComponent from '../../shared/base-component';

const COUNTRY_CODES: Record<string, string> = {
  Belarus: 'BY',
  Russia: 'RU',
  Poland: 'PL',
  Ukraine: 'UA',
};

export class SelectFieldView extends BaseComponent<'div'> {
  private selectView: BaseComponent<'select'>;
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

    this.selectView = new BaseComponent<'select'>({
      tag: 'select',
      className: ['form-select'],
    });

    options.forEach((option) => {
      const optionView = new BaseComponent<'option'>({
        tag: 'option',
        className: [],
        content: option,
      });
      this.selectView.getNode().append(optionView.getNode());
    });

    this.getNode().append(labelView.getNode(), this.selectView.getNode());
  }

  public onInput(callback: (value: string) => void): void {
    this.selectView.getNode().addEventListener('change', () => {
      const selectedCountry = this.selectView.getNode().value;
      const countryCode = COUNTRY_CODES[selectedCountry] || '';
      callback(countryCode);
    });
  }

  public getSelectNode(): HTMLSelectElement {
    return this.selectView.getNode();
  }
}

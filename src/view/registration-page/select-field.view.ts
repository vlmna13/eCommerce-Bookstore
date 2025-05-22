import RegistrationDataComponent from '../../components/registration-page/registration-data.component';
import BaseComponent from '../../shared/base-component';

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
      let countryCode = '';
      try {
        countryCode = RegistrationDataComponent.getCountryCode(selectedCountry);
      } catch {
        countryCode = '';
      }
      callback(countryCode);
    });
  }

  public getSelectNode(): HTMLSelectElement {
    return this.selectView.getNode();
  }
}

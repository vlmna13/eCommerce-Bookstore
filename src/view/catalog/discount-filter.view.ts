import BaseComponent from '../../shared/base-component';
import { ToggleCheckboxComponent } from '../../shared/checkbox.component';

export type DiscountFilterChangeHandler = (checked: boolean) => void;

export default class DiscountFilterView extends BaseComponent<'div'> {
  private checkbox: ToggleCheckboxComponent;

  constructor(onChange: DiscountFilterChangeHandler) {
    super({ tag: 'div', className: ['discount-filter'] });
    const title = new BaseComponent({
      tag: 'h3',
      className: ['filter-title'],
      content: 'Discount:',
    });
    this.getNode().append(title.getNode());

    this.checkbox = new ToggleCheckboxComponent(
      this.getNode(),
      'Only with discount',
      () => onChange(this.checkbox.isChecked())
    );
    this.getNode().append(this.checkbox.getNode());
  }

  public setChecked(): void {
    this.checkbox.isChecked();
  }

  public isChecked(): boolean {
    return this.checkbox.isChecked();
  }
}

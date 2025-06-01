import BaseComponent from '../../shared/base-component';

export type PriceFilterChangeHandler = (
  min: number | undefined,
  max: number | undefined
) => void;

export default class PriceFilterView extends BaseComponent<'div'> {
  private minInput: HTMLInputElement;
  private maxInput: HTMLInputElement;
  private onChange: PriceFilterChangeHandler;

  constructor(onChange: PriceFilterChangeHandler) {
    super({ tag: 'div', className: ['catalog-price-filter'] });
    this.onChange = onChange;

    const title = new BaseComponent({
      tag: 'h3',
      className: ['catalog-filter-title'],
      content: 'Price range:',
    });

    const minInputComponent = new BaseComponent({
      tag: 'input',
      className: ['catalog-price-filter-min'],
    });
    this.minInput = minInputComponent.getNode();
    this.minInput.type = 'number';
    this.minInput.min = '0';
    this.minInput.placeholder = 'from';

    const minLabel = new BaseComponent({
      tag: 'label',
      className: ['catalog-price-filter-min-label'],
    });
    minLabel.getNode().textContent = 'Min: ';
    minLabel.getNode().append(this.minInput);

    const maxInputComponent = new BaseComponent({
      tag: 'input',
      className: ['catalog-price-filter-max'],
    });
    this.maxInput = maxInputComponent.getNode();
    this.maxInput.type = 'number';
    this.maxInput.min = '0';
    this.maxInput.placeholder = 'to';

    const maxLabel = new BaseComponent({
      tag: 'label',
      className: ['catalog-price-filter-max-label'],
    });
    maxLabel.getNode().textContent = 'Max: ';
    maxLabel.getNode().append(this.maxInput);

    this.getNode().append(
      title.getNode(),
      minLabel.getNode(),
      maxLabel.getNode()
    );

    this.minInput.addEventListener('input', () => this.emitChange());
    this.maxInput.addEventListener('input', () => this.emitChange());
  }

  public setValues(min?: number, max?: number): void {
    this.minInput.value = min === undefined ? '' : String(min);
    this.maxInput.value = max === undefined ? '' : String(max);
  }

  private emitChange(): void {
    let min: number | undefined = undefined;
    let max: number | undefined = undefined;
    if (this.minInput.value.length > 0) min = Number(this.minInput.value);
    if (this.maxInput.value.length > 0) max = Number(this.maxInput.value);
    this.onChange(min, max);
  }
}

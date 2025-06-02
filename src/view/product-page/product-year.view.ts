import BaseComponent from '../../shared/base-component';

export class ProductYearView extends BaseComponent<'p'> {
  constructor(year: string) {
    super({
      tag: 'p',
      className: ['product-year'],
      content: year,
    });
  }
}

import BaseComponent from '../../shared/base-component';

export class ProductNumberPagesView extends BaseComponent<'p'> {
  constructor(numberPages: string) {
    super({
      tag: 'p',
      className: ['product-number-pages'],
      content: numberPages,
    });
  }
}

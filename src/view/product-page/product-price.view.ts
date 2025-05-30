import BaseComponent from '../../shared/base-component';

export class ProductPriceView extends BaseComponent<'div'> {
  constructor(price: number, discountPrice?: number) {
    super({
      tag: 'div',
      className: ['product-price'],
    });

    const priceElement = new BaseComponent<'span'>({
      parentNode: this.getNode(),
      tag: 'span',
      className: ['price'],
      content: `$${price.toFixed(2)}`,
    });

    if (discountPrice) {
      new BaseComponent<'span'>({
        parentNode: this.getNode(),
        tag: 'span',
        className: ['discount-price'],
        content: `$${discountPrice.toFixed(2)}`,
      });
      priceElement.getNode().classList.add('original-price');
    }
  }
}

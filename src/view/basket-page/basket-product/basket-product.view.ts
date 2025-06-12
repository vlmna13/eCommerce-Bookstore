import type { LineItem } from '@commercetools/platform-sdk';
import BaseComponent from '../../../shared/base-component';

export default class BasketProductView extends BaseComponent<'div'> {
  constructor(item: LineItem) {
    super({
      tag: 'div',
      className: ['basket-product-container'],
    });

    console.log(item); // не нужно
  }
}

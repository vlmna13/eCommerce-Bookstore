import BaseComponent from '../../../shared/base-component';

export default class BasketProductPlusBtnView extends BaseComponent<'button'> {
  constructor() {
    super({
      tag: 'button',
      className: ['basket-product-plus'],
      content: '+',
    });
  }
}

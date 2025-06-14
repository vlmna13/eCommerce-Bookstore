import BaseComponent from '../../../shared/base-component';

export default class BasketProductMinusBtnView extends BaseComponent<'button'> {
  constructor() {
    super({
      tag: 'button',
      className: ['basket-product-minus'],
      content: '−',
    });
  }
}

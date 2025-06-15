import BaseComponent from '../../../shared/base-component';

export default class BasketProductRemoveBtnView extends BaseComponent<'button'> {
  constructor() {
    super({
      tag: 'button',
      className: ['basket-product-remove'],
      content: 'Remove',
    });
  }
}

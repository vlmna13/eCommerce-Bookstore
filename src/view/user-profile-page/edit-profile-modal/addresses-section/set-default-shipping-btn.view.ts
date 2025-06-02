import BaseComponent from '../../../../shared/base-component';

export default class SetDefaultShippingBtnView extends BaseComponent<'button'> {
  constructor() {
    super({
      tag: 'button',
      className: ['set-default-shipping-btn', 'btn'],
      content: 'Set as default shipping address',
    });
  }
}

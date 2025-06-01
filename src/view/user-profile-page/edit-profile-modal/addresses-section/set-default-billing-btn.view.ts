import BaseComponent from '../../../../shared/base-component';

export default class SetDefaultBillingBtnView extends BaseComponent<'button'> {
  constructor() {
    super({
      tag: 'button',
      className: ['set-default-billing-btn', 'btn'],
      content: 'Set as default billing address',
    });
  }
}

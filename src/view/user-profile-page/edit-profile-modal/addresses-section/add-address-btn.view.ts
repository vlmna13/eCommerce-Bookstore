import BaseComponent from '../../../../shared/base-component';

export default class AddAddressBtnView extends BaseComponent<'button'> {
  constructor() {
    super({
      tag: 'button',
      className: ['add-address-btn', 'btn'],
      content: 'Add address',
    });
  }
}

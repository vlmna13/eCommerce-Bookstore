import BaseComponent from '../../../../shared/base-component';

export default class AddAddressBtnView extends BaseComponent<'div'> {
  constructor() {
    super({
      tag: 'div',
      className: ['add-address-btn', 'btn'],
      content: 'Add address',
    });
  }
}

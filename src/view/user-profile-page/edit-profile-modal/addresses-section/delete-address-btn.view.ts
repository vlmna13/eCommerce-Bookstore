import BaseComponent from '../../../../shared/base-component';

const CROSS = '✘';

export default class DeleteAddressBtnView extends BaseComponent<'button'> {
  constructor() {
    super({
      tag: 'button',
      className: ['delete-address-btn', 'btn'],
      content: CROSS,
    });
  }
}

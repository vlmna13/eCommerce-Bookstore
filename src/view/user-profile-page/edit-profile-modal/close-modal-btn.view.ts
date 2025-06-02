import BaseComponent from '../../../shared/base-component';

export default class CloseModalBtnView extends BaseComponent<'button'> {
  constructor() {
    super({
      tag: 'button',
      className: ['close-modal-btn', 'btn'],
      content: 'Close',
    });
  }
}

import BaseComponent from '../../../../shared/base-component';

export default class SubmitEditedAddressBtnView extends BaseComponent<'button'> {
  constructor() {
    super({
      tag: 'button',
      className: ['submit-edited-address-btn', 'btn'],
      content: 'Submit',
    });
  }
}

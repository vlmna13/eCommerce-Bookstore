import BaseComponent from '../../../shared/base-component';

export default class SubmitPasswordBtnView extends BaseComponent<'button'> {
  constructor() {
    super({
      tag: 'button',
      className: ['submit-new-password', 'btn'],
      content: 'Submit',
    });
  }
}

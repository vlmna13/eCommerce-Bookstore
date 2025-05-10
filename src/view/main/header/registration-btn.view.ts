import BaseComponent from '../../../shared/base-component';

export default class RegistrationBtnView extends BaseComponent<'button'> {
  constructor() {
    super({
      tag: 'button',
      className: ['registration-btn'],
      content: 'Register',
    });
  }
}

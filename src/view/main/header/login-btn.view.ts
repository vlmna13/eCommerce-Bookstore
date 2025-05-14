import BaseComponent from '../../../shared/base-component';

export default class LoginBtnView extends BaseComponent<'button'> {
  constructor() {
    super({
      tag: 'button',
      className: ['login-btn'],
      content: 'Log in',
    });
  }
}

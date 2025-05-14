import type LoginBtnView from '../../../view/main/header/login-btn.view';

export default class LoginBtnService {
  constructor(btn: LoginBtnView) {
    btn
      .getNode()
      .addEventListener('click', () => console.log('route to Login Page'));
  }
}

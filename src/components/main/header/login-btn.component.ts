import LoginBtnService from '../../../service/main/header/login-btn.service';
import LoginBtnView from '../../../view/main/header/login-btn.view';

export default class LoginBtnComponent {
  public loginBtnView: LoginBtnView;

  constructor() {
    this.loginBtnView = new LoginBtnView();
    new LoginBtnService(this.loginBtnView);
  }
}

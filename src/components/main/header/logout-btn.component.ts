import LogoutBtnService from '../../../service/main/header/logout-btn.service';
import LogoutBtnView from '../../../view/main/header/logout-btn.view';

export default class LogoutBtnComponent {
  public logoutBtnView: LogoutBtnView;

  constructor() {
    this.logoutBtnView = new LogoutBtnView();
    new LogoutBtnService(this.logoutBtnView);
  }
}

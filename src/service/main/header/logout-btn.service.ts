import AppRouter from '../../../shared/app-router';
import { APP_ROUTES } from '../../../shared/enum';
import type LogoutBtnView from '../../../view/main/header/logout-btn.view';

export default class LogoutBtnService {
  constructor(logoutBtn: LogoutBtnView) {
    logoutBtn.getNode().addEventListener('click', () => {
      // make logout of current user
      AppRouter.routeTo(APP_ROUTES.login); // should trigger after succesful logout
    });
  }
}

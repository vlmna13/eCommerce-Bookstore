import AppRouter from '../../../shared/app-router';
import { APP_ROUTES } from '../../../shared/enum';
import type LoginBtnView from '../../../view/main/header/login-btn.view';

export default class LoginBtnService {
  constructor(btn: LoginBtnView) {
    btn
      .getNode()
      .addEventListener('click', () => AppRouter.routeTo(APP_ROUTES.login));
  }
}

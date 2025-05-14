import AppRouter from '../../../shared/app-router';
import { APP_ROUTES } from '../../../shared/enum';
import type RegistrationBtnView from '../../../view/main/header/registration-btn.view';

export default class RegistrationBtnService {
  constructor(registrationBtn: RegistrationBtnView) {
    registrationBtn
      .getNode()
      .addEventListener('click', () =>
        AppRouter.routeTo(APP_ROUTES.registration)
      );
  }
}

import AppRouter from '../../../shared/app-router';
import { APP_ROUTES } from '../../../shared/enum';
import type ProfileBtnView from '../../../view/main/header/profile-btn.view';

export default class ProfileBtnService {
  constructor(profileBtn: ProfileBtnView) {
    profileBtn
      .getNode()
      .addEventListener('click', () => AppRouter.routeTo(APP_ROUTES.user));
  }
}

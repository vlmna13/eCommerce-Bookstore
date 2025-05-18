import AppRouter from '../../../shared/app-router';
import { CommerceToolsClient } from '../../../shared/commerce-tools/client-builder';
import { TokenStoreManage } from '../../../shared/commerce-tools/token-store';
import User from '../../../shared/commerce-tools/user';
import { APP_ROUTES } from '../../../shared/enum';
import type LogoutBtnView from '../../../view/main/header/logout-btn.view';
import NavigationView from '../../../view/main/header/navigation.view';

export default class LogoutBtnService {
  constructor(logoutBtn: LogoutBtnView) {
    logoutBtn.getNode().addEventListener('click', () => {
      if (User.getInstance().isAuthenticated()) {
        User.getInstance().clearUser();
        TokenStoreManage.getInstance().removeTokenInfo();
        CommerceToolsClient.getInstance().createAnonymousClient();
        AppRouter.routeTo(APP_ROUTES.login);
        NavigationView.getInstance().toggleBtnsForAuthorizedUser(false);
      } else {
        console.log('You are not authorized');
      }
    });
  }
}

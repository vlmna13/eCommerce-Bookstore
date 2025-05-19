import AppRouter from '../../shared/app-router';
import { APP_ROUTES } from '../../shared/enum';
import type ReturnBtnView from '../../view/error-page/return-btn.view';

export default class ReturnBtnService {
  constructor(returnBtn: ReturnBtnView) {
    returnBtn
      .getNode()
      .addEventListener('click', () => AppRouter.routeTo(APP_ROUTES.main));
  }
}

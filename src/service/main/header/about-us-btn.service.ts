import AppRouter from '../../../shared/app-router';
import { APP_ROUTES } from '../../../shared/enum';
import type AboutUsBtnView from '../../../view/main/header/about-us-btn.view';

export default class AboutUsBtnService {
  constructor(aboutUsBtn: AboutUsBtnView) {
    aboutUsBtn
      .getNode()
      .addEventListener('click', () => AppRouter.routeTo(APP_ROUTES.about));
  }
}

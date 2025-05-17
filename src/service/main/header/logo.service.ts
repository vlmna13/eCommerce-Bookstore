import AppRouter from '../../../shared/app-router';
import { APP_ROUTES } from '../../../shared/enum';
import type LogoView from '../../../view/main/header/logo.view';

export default class LogoService {
  constructor(logo: LogoView) {
    logo
      .getNode()
      .addEventListener('click', () => AppRouter.routeTo(APP_ROUTES.main));
  }
}

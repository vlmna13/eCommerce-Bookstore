import AppRouter from '../../../shared/app-router';
import { APP_ROUTES } from '../../../shared/enum';
import type CatalogBtnView from '../../../view/main/header/catalog-btn.view';

export default class CatalogBtnService {
  constructor(catalogBtn: CatalogBtnView) {
    catalogBtn.getNode().addEventListener('click', () => {
      AppRouter.routeTo(APP_ROUTES.catalog);
    });
  }
}

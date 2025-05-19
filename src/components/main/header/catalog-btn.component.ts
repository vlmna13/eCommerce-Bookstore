import CatalogBtnService from '../../../service/main/header/catalog-btn.service';
import CatalogBtnView from '../../../view/main/header/catalog-btn.view';

export default class CatalogBtnComponent {
  public catalogBtnView: CatalogBtnView;

  constructor() {
    this.catalogBtnView = new CatalogBtnView();
    new CatalogBtnService(this.catalogBtnView);
  }
}

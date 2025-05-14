import type CatalogBtnView from '../../../view/main/header/catalog-btn.view';

export default class CatalogBtnService {
  constructor(catalogBtn: CatalogBtnView) {
    catalogBtn.getNode().addEventListener('click', () => {
      console.log('Open Catalog Page');
    });
  }
}

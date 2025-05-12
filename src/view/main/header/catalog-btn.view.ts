import BaseComponent from '../../../shared/base-component';

export default class CatalogBtnView extends BaseComponent<'button'> {
  constructor() {
    super({
      tag: 'button',
      className: ['catalog-btn'],
      content: 'Catalog',
    });
  }
}

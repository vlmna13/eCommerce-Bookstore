import CatalogBtnComponent from '../../components/main/header/catalog-btn.component';
import BaseComponent from '../../shared/base-component';
import './basket.style.css';

export default class EmptyBasketView extends BaseComponent<'main'> {
  private catalogBtn: CatalogBtnComponent;

  constructor() {
    super({
      tag: 'main',
      className: ['empty-basket'],
    });

    new BaseComponent<'div'>({
      parentNode: this.getNode(),
      tag: 'div',
      className: ['empty-basket-message'],
      content: `Looks like you don't have any books in your basket yet, let's find something fitting your taste!`,
    });

    this.catalogBtn = new CatalogBtnComponent();
    this.catalogBtn.catalogBtnView
      .getNode()
      .classList.add('basket-catalog-btn');
    this.getNode().append(this.catalogBtn.catalogBtnView.getNode());
  }
}

import type { LineItem } from '@commercetools/platform-sdk';
import BaseComponent from '../../shared/base-component';
import PromoFieldComponent from '../../components/basket-page/promo-field.component';

export default class ProductListView extends BaseComponent<'div'> {
  public promoField: PromoFieldComponent;

  constructor() {
    super({
      tag: 'div',
      className: ['basket'],
    });

    this.promoField = new PromoFieldComponent();
    this.getNode().append(this.promoField.view.getNode());
  }

  public showProducts(products: LineItem[]): void {
    console.log(products, this); // не нужно
  }
}

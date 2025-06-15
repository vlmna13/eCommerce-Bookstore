import type { LineItem } from '@commercetools/platform-sdk';
import BaseComponent from '../../shared/base-component';
import BasketProductView from './basket-product/basket-product.view';

type BasketProductsListViewCallbacks = {
  onPlus: (item: LineItem) => void;
  onMinus: (item: LineItem) => void;
  onRemove: (item: LineItem) => void;
};

export default class BasketProductsListView extends BaseComponent<'div'> {
  private productViews: Map<string, BasketProductView> = new Map();

  constructor(
    products: LineItem[],
    callbacks: BasketProductsListViewCallbacks
  ) {
    super({
      tag: 'div',
      className: ['basket-products-list'],
    });

    this.renderProducts(products, callbacks);
  }

  public renderProducts(
    products: LineItem[],
    callbacks: BasketProductsListViewCallbacks
  ): void {
    const container = this.getNode();
    while (container.firstChild) {
      container.firstChild.remove();
    }
    this.productViews.clear();

    products.forEach((item) => {
      const productView = new BasketProductView(
        item,
        () => callbacks.onPlus(item),
        () => callbacks.onMinus(item),
        () => callbacks.onRemove(item)
      );
      this.productViews.set(item.id, productView);
      container.append(productView.getNode());
    });
  }

  public updateProduct(item: LineItem): void {
    const productView = this.productViews.get(item.id);
    if (productView) {
      productView.update(item);
    }
  }
}

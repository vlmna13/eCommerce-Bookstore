import type { LineItem } from '@commercetools/platform-sdk';
import BaseComponent from '../../shared/base-component';
import BasketProductsListView from './basket-product-list.view';
import BasketTotalView from './basket-total.view';

type ProductListViewCallbacks = {
  onPlus: (item: LineItem) => void;
  onMinus: (item: LineItem) => void;
  onRemove: (item: LineItem) => void;
  onClear: () => void;
};

export default class ProductListView extends BaseComponent<'div'> {
  private productsListView: BasketProductsListView;
  private totalView: BasketTotalView;
  private clearBtn: BaseComponent<'button'>;

  constructor(products: LineItem[], callbacks: ProductListViewCallbacks) {
    super({
      tag: 'div',
      className: ['basket'],
    });

    this.productsListView = new BasketProductsListView(products, callbacks);

    this.totalView = new BasketTotalView();

    this.clearBtn = new BaseComponent<'button'>({
      tag: 'button',
      className: ['basket-clear-btn'],
      content: 'Clear basket',
    });

    this.clearBtn.getNode().addEventListener('click', callbacks.onClear);

    this.getNode().append(
      this.productsListView.getNode(),
      this.totalView.getNode(),
      this.clearBtn.getNode()
    );
  }

  public updateProduct(item: LineItem): void {
    this.productsListView.updateProduct(item);
  }

  public setTotalSum(sum: number, currency: string): void {
    this.totalView.setTotal(sum, currency);
  }

  public setDiscountedTotalSum(newSum: number, oldSum: number): void {
    this.totalView.setDiscountedTotal(newSum, oldSum);
  }

  public destroy(): void {
    this.getNode().remove();
  }
}

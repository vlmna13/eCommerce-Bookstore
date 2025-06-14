import type { LineItem } from '@commercetools/platform-sdk';
import BaseComponent from '../../shared/base-component';
import BasketProductView from './basket-product/basket-product.view';

export default class ProductListView extends BaseComponent<'div'> {
  private productsContainer: BaseComponent<'div'>;
  private totalSumDiv: BaseComponent<'div'>;
  private clearBtn: BaseComponent<'button'>;

  constructor() {
    super({
      tag: 'div',
      className: ['basket'],
    });

    this.productsContainer = new BaseComponent<'div'>({
      tag: 'div',
      className: ['basket-products-list'],
    });

    this.totalSumDiv = new BaseComponent<'div'>({
      tag: 'div',
      className: ['basket-total-sum'],
    });

    this.clearBtn = new BaseComponent<'button'>({
      tag: 'button',
      className: ['basket-clear-btn'],
      content: 'Clear basket',
    });

    this.getNode().append(
      this.productsContainer.getNode(),
      this.totalSumDiv.getNode(),
      this.clearBtn.getNode()
    );
  }

  public renderProducts(
    products: LineItem[],
    onPlus: (item: LineItem) => void,
    onMinus: (item: LineItem) => void,
    onRemove: (item: LineItem) => void
  ): void {
    const container = this.productsContainer.getNode();
    while (container.firstChild) {
      container.firstChild.remove();
    }

    products.forEach((item) => {
      const productView = new BasketProductView(item);

      productView.plusBtn.addEventListener('click', () => onPlus(item));
      productView.minusBtn.addEventListener('click', () => onMinus(item));
      productView.removeBtn.addEventListener('click', () => onRemove(item));

      container.append(productView.getNode());
    });
  }

  public setTotalSum(sum: number, currency: string): void {
    this.totalSumDiv.getNode().textContent = `Total: ${sum.toFixed(2)} ${currency}`;
  }

  public setOnClear(callback: () => void): void {
    this.clearBtn.getNode().addEventListener('click', callback);
  }

  public destroy(): void {
    this.getNode().remove();
  }
}

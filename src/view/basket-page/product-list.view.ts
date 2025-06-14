import type { LineItem } from '@commercetools/platform-sdk';
import BaseComponent from '../../shared/base-component';
import BasketProductView from './basket-product/basket-product.view';

const currencySymbol = '$';

type ProductListViewCallbacks = {
  onPlus: (item: LineItem) => void;
  onMinus: (item: LineItem) => void;
  onRemove: (item: LineItem) => void;
  onClear: () => void;
};

export default class ProductListView extends BaseComponent<'div'> {
  private productsContainer: BaseComponent<'div'>;
  private totalSumDiv: BaseComponent<'div'>;
  private clearBtn: BaseComponent<'button'>;

  constructor(products: LineItem[], callbacks: ProductListViewCallbacks) {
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

    this.clearBtn.getNode().addEventListener('click', callbacks.onClear);

    this.getNode().append(
      this.productsContainer.getNode(),
      this.totalSumDiv.getNode(),
      this.clearBtn.getNode()
    );

    this.renderProducts(
      products,
      callbacks.onPlus,
      callbacks.onMinus,
      callbacks.onRemove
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
    const node = this.totalSumDiv.getNode();
    node.textContent = '';
    const label = new BaseComponent<'span'>({
      tag: 'span',
      className: ['basket-total-label'],
      content: 'Total: ',
    });
    const value = new BaseComponent<'span'>({
      tag: 'span',
      className: ['basket-total-value'],
      content: `${sum.toFixed(2)} ${currency}`,
    });
    node.append(label.getNode(), value.getNode());
  }

  public setDiscountedTotalSum(newSum: number, oldSum: number): void {
    const node = this.totalSumDiv.getNode();
    node.textContent = '';
    const label = new BaseComponent<'span'>({
      tag: 'span',
      className: ['basket-total-label'],
      content: 'Total: ',
    });
    const oldPrice = new BaseComponent<'span'>({
      tag: 'span',
      className: ['basket-old-price'],
      content: `${oldSum.toFixed(2)} ${currencySymbol}`,
    });
    const newPrice = new BaseComponent<'span'>({
      tag: 'span',
      className: ['basket-discounted-price'],
      content: `${newSum.toFixed(2)} ${currencySymbol}`,
    });
    node.append(label.getNode(), oldPrice.getNode(), newPrice.getNode());
  }

  public destroy(): void {
    this.getNode().remove();
  }
}

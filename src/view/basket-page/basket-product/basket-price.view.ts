import BaseComponent from '../../../shared/base-component';
import type { LineItem } from '@commercetools/platform-sdk';

const currencySymbol = '$';

export default class BasketPriceView extends BaseComponent<'div'> {
  private unitPriceDiv: BaseComponent<'div'>;
  private totalDiv: BaseComponent<'div'>;

  constructor(item: LineItem) {
    super({
      tag: 'div',
      className: ['basket-product-price-block'],
    });

    this.unitPriceDiv = new BaseComponent<'div'>({
      tag: 'div',
      className: ['basket-product-unit-price'],
    });

    this.totalDiv = new BaseComponent<'div'>({
      tag: 'div',
      className: ['basket-product-total-price'],
    });

    this.getNode().append(this.unitPriceDiv.getNode(), this.totalDiv.getNode());
    this.render(item);
  }

  private static createLabel(text: string): HTMLSpanElement {
    return new BaseComponent<'span'>({
      tag: 'span',
      className: ['basket-unit-price-label'],
      content: text,
    }).getNode();
  }

  private static createOldPrice(price: number): HTMLSpanElement {
    return new BaseComponent<'span'>({
      tag: 'span',
      className: ['basket-old-price'],
      content: `${price.toFixed(2)} ${currencySymbol}`,
    }).getNode();
  }

  private static createDiscountedPrice(price: number): HTMLSpanElement {
    return new BaseComponent<'span'>({
      tag: 'span',
      className: ['basket-discounted-price'],
      content: `${price.toFixed(2)} ${currencySymbol}`,
    }).getNode();
  }
  public update(item: LineItem): void {
    this.render(item);
  }

  private render(item: LineItem): void {
    this.unitPriceDiv.getNode().textContent = '';
    this.totalDiv.getNode().textContent = '';

    const pricePerOne = item.price.value.centAmount / 100;
    const discountedPerOne = item.price.discounted
      ? item.price.discounted.value.centAmount / 100
      : undefined;

    if (discountedPerOne && discountedPerOne < pricePerOne) {
      this.unitPriceDiv
        .getNode()
        .append(
          BasketPriceView.createLabel('Price for unit: '),
          BasketPriceView.createOldPrice(pricePerOne),
          BasketPriceView.createDiscountedPrice(discountedPerOne)
        );
    } else {
      this.unitPriceDiv
        .getNode()
        .append(
          BasketPriceView.createLabel(
            `Price for unit: ${pricePerOne.toFixed(2)} ${currencySymbol}`
          )
        );
    }

    const totalPrice = item.totalPrice.centAmount / 100;
    this.totalDiv
      .getNode()
      .append(
        BasketPriceView.createLabel(
          `Total cost: ${totalPrice.toFixed(2)} ${currencySymbol}`
        )
      );
  }
}

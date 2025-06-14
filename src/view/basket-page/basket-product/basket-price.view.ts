import BaseComponent from '../../../shared/base-component';
import type { LineItem } from '@commercetools/platform-sdk';

const currencySymbol = '$';

export default class BasketPriceView extends BaseComponent<'div'> {
  constructor(item: LineItem) {
    super({
      tag: 'div',
      className: ['basket-product-price-block'],
    });
    const unitPriceDiv = new BaseComponent<'div'>({
      tag: 'div',
      className: ['basket-product-unit-price'],
    });

    const pricePerOne = item.price.value.centAmount / 100;
    let discountedPerOne: number | undefined;
    if (item.price.discounted) {
      discountedPerOne = item.price.discounted.value.centAmount / 100;
    }

    if (discountedPerOne && discountedPerOne < pricePerOne) {
      const label = new BaseComponent<'span'>({
        tag: 'span',
        className: ['basket-unit-price-label'],
        content: 'Price for unit: ',
      });
      const oldPrice = new BaseComponent<'span'>({
        tag: 'span',
        className: ['basket-old-price'],
        content: `${pricePerOne.toFixed(2)} ${currencySymbol}`,
      });
      const newPrice = new BaseComponent<'span'>({
        tag: 'span',
        className: ['basket-discounted-price'],
        content: `${discountedPerOne.toFixed(2)} ${currencySymbol}`,
      });
      unitPriceDiv
        .getNode()
        .append(label.getNode(), oldPrice.getNode(), newPrice.getNode());
    } else {
      unitPriceDiv.getNode().textContent = `Price for unit: ${pricePerOne.toFixed(2)} ${currencySymbol}`;
    }

    const totalDiv = new BaseComponent<'div'>({
      tag: 'div',
      className: ['basket-product-total-price'],
    });
    const totalPrice = item.totalPrice.centAmount / 100;
    totalDiv.getNode().textContent = `Total cost: ${totalPrice.toFixed(2)} ${currencySymbol}`;

    this.getNode().append(unitPriceDiv.getNode(), totalDiv.getNode());
  }
}

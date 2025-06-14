import type { LineItem } from '@commercetools/platform-sdk';
import BaseComponent from '../../../shared/base-component';
import BasketPriceView from './basket-price.view';

export default class BasketProductView extends BaseComponent<'div'> {
  public plusBtn: HTMLButtonElement;
  public minusBtn: HTMLButtonElement;
  public removeBtn: HTMLButtonElement;
  public quantitySpan: HTMLSpanElement;

  constructor(item: LineItem) {
    super({
      tag: 'div',
      className: ['basket-product-container'],
    });

    const img = new BaseComponent<'img'>({
      tag: 'img',
      className: ['basket-product-img'],
    });
    img.getNode().src = item.variant.images?.[0]?.url || '';
    img.getNode().alt = item.name['en-US'] || '';

    const title = new BaseComponent<'div'>({
      tag: 'div',
      className: ['basket-product-title'],
      content: item.name['en-US'] || '',
    });

    // const priceValue = item.price.value.centAmount / 100;
    // const currency = item.price.value.currencyCode;
    // let discountedValue: number | undefined;
    // if (item.price.discounted) {
    //   discountedValue = item.price.discounted.value.centAmount / 100;
    // }

    const priceView = new BasketPriceView(item);

    this.quantitySpan = new BaseComponent<'span'>({
      tag: 'span',
      className: ['basket-product-quantity'],
      content: String(item.quantity),
    }).getNode();

    this.plusBtn = new BaseComponent<'button'>({
      tag: 'button',
      className: ['basket-product-plus'],
      content: '+',
    }).getNode();

    this.minusBtn = new BaseComponent<'button'>({
      tag: 'button',
      className: ['basket-product-minus'],
      content: '−',
    }).getNode();

    this.removeBtn = new BaseComponent<'button'>({
      tag: 'button',
      className: ['basket-product-remove'],
      content: 'Remove',
    }).getNode();

    const controls = new BaseComponent<'div'>({
      tag: 'div',
      className: ['basket-product-controls'],
    });
    controls
      .getNode()
      .append(this.minusBtn, this.quantitySpan, this.plusBtn, this.removeBtn);

    this.getNode().append(
      img.getNode(),
      title.getNode(),
      priceView.getNode(),
      controls.getNode()
    );
  }
}

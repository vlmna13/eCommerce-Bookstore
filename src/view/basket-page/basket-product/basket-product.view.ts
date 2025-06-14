import type { LineItem } from '@commercetools/platform-sdk';
import BaseComponent from '../../../shared/base-component';
import BasketPriceView from './basket-price.view';
import BasketProductPlusBtnComponent from '../../../components/basket-page/plus-btn.component';
import BasketProductMinusBtnComponent from '../../../components/basket-page/minus-btn.component';
import BasketProductRemoveBtnComponent from '../../../components/basket-page/remove-btn.component';

export default class BasketProductView extends BaseComponent<'div'> {
  public plusBtn: HTMLButtonElement;
  public minusBtn: HTMLButtonElement;
  public removeBtn: HTMLButtonElement;
  public quantitySpan: HTMLSpanElement;

  constructor(
    item: LineItem,
    onPlus: () => void,
    onMinus: () => void,
    onRemove: () => void
  ) {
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

    const priceView = new BasketPriceView(item);

    this.quantitySpan = new BaseComponent<'span'>({
      tag: 'span',
      className: ['basket-product-quantity'],
      content: String(item.quantity),
    }).getNode();

    const plusBtnComponent = new BasketProductPlusBtnComponent(onPlus);
    const minusBtnComponent = new BasketProductMinusBtnComponent(onMinus);
    const removeBtnComponent = new BasketProductRemoveBtnComponent(onRemove);

    this.plusBtn = plusBtnComponent.view.getNode();
    this.minusBtn = minusBtnComponent.view.getNode();
    this.removeBtn = removeBtnComponent.view.getNode();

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

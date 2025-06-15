import BaseComponent from '../../shared/base-component';

const currencySymbol = '$';

export default class BasketTotalView extends BaseComponent<'div'> {
  constructor() {
    super({
      tag: 'div',
      className: ['basket-total-sum'],
    });
  }

  public setTotal(sum: number, currency: string): void {
    this.getNode().textContent = '';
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
    this.getNode().append(label.getNode(), value.getNode());
  }

  public setDiscountedTotal(newSum: number, oldSum: number): void {
    this.getNode().textContent = '';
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
    this.getNode().append(
      label.getNode(),
      oldPrice.getNode(),
      newPrice.getNode()
    );
  }
}

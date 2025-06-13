import BaseComponent from '../../shared/base-component';

export default class PromoCodeView extends BaseComponent<'div'> {
  private promo = new BaseComponent<'span'>({
    tag: 'span',
    className: ['promo'],
    content: 'RSSDONE',
  });

  constructor() {
    super({
      tag: 'div',
      className: ['promo-text'],
      content: '20% Discount Available with Promocode: ',
    });

    this.getNode().append(this.promo.getNode());
  }
}

import BaseComponent from '../../../shared/base-component';
import type { LineItem } from '@commercetools/platform-sdk';

export default class BasketProductInfoView extends BaseComponent<'div'> {
  constructor(item: LineItem, onClick: () => void) {
    super({
      tag: 'div',
      className: ['basket-product-info'],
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

    this.getNode().append(img.getNode(), title.getNode());
    this.getNode().addEventListener('click', onClick);
  }
}

import BaseComponent from '../../shared/base-component';

export class ProductTitleView extends BaseComponent<'h1'> {
  constructor(title: string) {
    super({
      tag: 'h1',
      className: ['product-title'],
      content: title,
    });
  }
}

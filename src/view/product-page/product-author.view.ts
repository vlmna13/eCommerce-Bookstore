import BaseComponent from '../../shared/base-component';

export class ProductAuthorView extends BaseComponent<'p'> {
  constructor(author: string) {
    super({
      tag: 'p',
      className: ['product-author'],
      content: author,
    });
  }
}

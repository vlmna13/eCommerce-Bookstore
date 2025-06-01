import BaseComponent from '../../shared/base-component';

export class ProductDescriptionView extends BaseComponent<'p'> {
  constructor(description: string) {
    super({
      tag: 'p',
      className: ['product-description'],
      content: description,
    });
  }
}

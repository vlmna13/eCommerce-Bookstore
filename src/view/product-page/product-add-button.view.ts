import BaseComponent from '../../shared/base-component';

export class AddButtonView extends BaseComponent<'button'> {
  private productId: string;
  constructor(productId: string) {
    super({
      tag: 'button',
      className: ['add-button'],
      content: 'Add to Cart',
    });
    this.productId = productId;
    this.getProductId();
  }

  public getProductId(): string {
    return this.productId;
  }
}

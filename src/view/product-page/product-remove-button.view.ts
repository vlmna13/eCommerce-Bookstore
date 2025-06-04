import BaseComponent from '../../shared/base-component';

export class RemoveButtonView extends BaseComponent<'button'> {
  private productId: string;
  constructor(productId: string) {
    super({
      tag: 'button',
      className: ['remove-button'],
      content: 'Remove from Cart',
    });
    this.productId = productId;
    this.getProductId();
  }

  public getProductId(): string {
    return this.productId;
  }
}

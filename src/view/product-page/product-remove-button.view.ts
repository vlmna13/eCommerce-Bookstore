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
    this.getNode().disabled = true;
  }

  public getProductId(): string {
    return this.productId;
  }

  public enable(): void {
    this.getNode().disabled = false;
  }

  public disable(): void {
    this.getNode().disabled = true;
  }
}

import BaseComponent from '../../shared/base-component';

export class AddButtonView extends BaseComponent<'button'> {
  private productId: string;
  constructor(productId: string) {
    super({
      tag: 'button',
      className: ['add-button'],
      content: 'In Cart',
    });
    this.productId = productId;
    this.getNode().disabled = true;
  }

  public getProductId(): string {
    return this.productId;
  }

  public enable(): void {
    this.getNode().disabled = false;
    this.getNode().textContent = 'Add to Cart';
  }

  public disable(): void {
    this.getNode().disabled = true;
    this.getNode().textContent = 'In Cart';
  }
}

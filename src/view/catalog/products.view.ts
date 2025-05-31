import type { ProductProjection } from '@commercetools/platform-sdk';
import BaseComponent from '../../shared/base-component';
import ProductView from './product.view';
import './style.css';

export default class ProductsView extends BaseComponent<'div'> {
  constructor() {
    super({
      tag: 'div',
      className: ['products-wrapper'],
    });
  }

  public setProducts(products: ProductProjection[], message?: string): void {
    this.clearProducts();
    if (message) {
      const messageElement = document.createElement('div');
      messageElement.className = 'products-suggestion-message';
      messageElement.textContent = message;
      this.getNode().append(messageElement);
    }
    products.forEach((product) => {
      const productElement = new ProductView(product);
      this.addProduct(productElement.getNode());
    });
  }

  public addProduct(product: HTMLElement): void {
    this.getNode().append(product);
  }

  public clearProducts(): void {
    const node = this.getNode();
    while (node.firstChild) {
      node.firstChild.remove();
    }
  }

  public showSuggestionMessage(message: string): void {
    this.clearProducts();
    const messageElement = document.createElement('div');
    messageElement.className = 'products-suggestion-message';
    messageElement.textContent = message;
    this.getNode().append(messageElement);
  }

  public showError(message: string): void {
    this.clearProducts();
    const errorElement = document.createElement('div');
    errorElement.className = 'products-error-message';
    errorElement.textContent = message;
    this.getNode().append(errorElement);
  }
}

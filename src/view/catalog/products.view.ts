import type { ProductProjection } from '@commercetools/platform-sdk';
import BaseComponent from '../../shared/base-component';
import ProductView from './product.view';
import './catalog-style.css';

export default class ProductsView extends BaseComponent<'div'> {
  constructor() {
    super({
      tag: 'div',
      className: ['catalog-products-wrapper'],
    });
  }

  public setProducts(products: ProductProjection[], message?: string): void {
    console.log('ProductsView', products);
    this.clearProducts();
    if (message) {
      this.showSuggestionMessage(message);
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
    const messageElement = new BaseComponent({
      tag: 'div',
      className: ['catalog-products-suggestion-message'],
      content: message,
    });
    this.getNode().append(messageElement.getNode());
  }

  public showError(message: string): void {
    this.clearProducts();
    const errorElement = new BaseComponent({
      tag: 'div',
      className: ['catalog-products-error-message'],
      content: message,
    });
    this.getNode().append(errorElement.getNode());
  }
}

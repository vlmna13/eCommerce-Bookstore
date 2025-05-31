import type ProductView from '../../view/catalog/product.view';

export default class ProductService {
  public static handleProductClick(
    product: ProductView,
    productId: string
  ): void {
    product.getNode().addEventListener('click', () => {
      globalThis.location.hash = `/product/${productId}`;
      console.log(productId);
    });
  }
}

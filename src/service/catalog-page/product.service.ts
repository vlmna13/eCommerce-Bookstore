import type ProductView from '../../view/catalog/product.view';

export default class ProductService {
  public static handleProductClick(
    product: ProductView,
    productKey: string
  ): void {
    product.getNode().addEventListener('click', () => {
      globalThis.location.hash = `/product/${productKey}`;
      console.log(productKey);
    });
  }
}

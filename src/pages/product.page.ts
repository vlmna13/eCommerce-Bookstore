import ProductDetailedService from '../service/product-page/product-detailed.service';

export default class ProductPage {
  private productContainerView: ProductDetailedService;
  constructor(private productId: string) {
    this.productContainerView = new ProductDetailedService(this.productId);
  }

  public showPage(): void {
    document.body.append(this.productContainerView.getNode());
  }

  public destroy(): void {
    this.productContainerView.destroy();
  }
}

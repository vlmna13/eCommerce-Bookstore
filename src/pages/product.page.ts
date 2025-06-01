import ProductDetailedService from '../service/product-page/product-detailed.service';

export default class ProductPage {
  private productContainerView: ProductDetailedService;
  private productKey: string;
  constructor(productKey: string) {
    this.productKey = productKey;
    this.productContainerView = new ProductDetailedService(this.productKey);
  }

  public showPage(): void {
    document.body.append(this.productContainerView.getNode());
  }

  public destroy(): void {
    this.productContainerView.destroy();
  }
}

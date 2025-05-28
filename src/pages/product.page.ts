import ProductDetailedService from '../service/product-page/product-detailed.service';

export default class ProductPage {
  private productContainerView: ProductDetailedService;
  constructor() {
    this.productContainerView = new ProductDetailedService();
  }

  public showPage(): void {
    document.body.append(this.productContainerView.getNode());
  }

  public destroy(): void {
    this.productContainerView.destroy();
  }
}

import ProductDetailedService from '../service/product-page/product-detailed.service';
import HeaderView from '../view/main/header/header.view';

export default class ProductPage {
  private productContainerView: ProductDetailedService;
  private productKey: string;
  private header: HeaderView;

  constructor(productKey: string) {
    this.productKey = productKey;
    this.productContainerView = new ProductDetailedService(this.productKey);
    this.header = HeaderView.getInstance();
  }

  public showPage(): void {
    document.body.append(this.productContainerView.getNode());
    document.body.prepend(this.header.getNode());
  }

  public destroy(): void {
    this.productContainerView.destroy();
    this.header.destroy();
  }
}

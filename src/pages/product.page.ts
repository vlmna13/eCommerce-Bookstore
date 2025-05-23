import ProductMainView from '../view/product-page/product-main-container.view';

export default class ProductPage {
  private productContainerView: ProductMainView;
  constructor() {
    this.productContainerView = new ProductMainView();
  }

  public showPage(): void {
    document.body.append(this.productContainerView.getNode());
  }

  public destroy(): void {
    this.productContainerView.destroy();
  }
}

import ProductContainerView from '../view/product-page/product-container.view';

export default class ProductPage {
  private productContainerView: ProductContainerView;
  constructor() {
    this.productContainerView = new ProductContainerView();
  }

  public showPage(): void {
    document.body.append(this.productContainerView.getNode());
  }

  public destroy(): void {
    this.productContainerView.destroy();
  }
}

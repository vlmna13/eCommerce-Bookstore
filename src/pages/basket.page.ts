import HeaderView from '../view/main/header/header.view';
import BasketView from '../view/basket-page/basket-page.view';
export default class BasketPage {
  private header: HeaderView;
  private basketView: BasketView;

  constructor() {
    this.header = HeaderView.getInstance();
    this.basketView = new BasketView();
  }

  public showPage(): void {
    document.body.append(this.header.getNode());
    document.body.append(this.basketView.getNode());
    void this.basketView.show();
  }

  public destroy(): void {
    this.header.destroy();
    this.basketView.destroy();
  }
}

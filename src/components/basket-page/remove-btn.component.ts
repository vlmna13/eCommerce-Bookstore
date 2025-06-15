import BasketProductRemoveBtnView from '../../view/basket-page/basket-product/remove-btn.view';
import BasketProductRemoveBtnService from '../../service/basket-page/remove-btn.service';

export default class BasketProductRemoveBtnComponent {
  public view: BasketProductRemoveBtnView;

  constructor(onRemove: () => void) {
    this.view = new BasketProductRemoveBtnView();
    new BasketProductRemoveBtnService(this.view, onRemove);
  }
}

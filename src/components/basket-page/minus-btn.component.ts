import BasketProductMinusBtnView from '../../view/basket-page/basket-product/minus-btn.view';
import BasketProductMinusBtnService from '../../service/basket-page/minus-btn.service';

export default class BasketProductMinusBtnComponent {
  public view: BasketProductMinusBtnView;

  constructor(onMinus: () => void) {
    this.view = new BasketProductMinusBtnView();
    new BasketProductMinusBtnService(this.view, onMinus);
  }
}

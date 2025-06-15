import BasketProductPlusBtnView from '../../view/basket-page/basket-product/plus-btn.view';
import BasketProductPlusBtnService from '../../service/basket-page/plus-btn.service';

export default class BasketProductPlusBtnComponent {
  public view: BasketProductPlusBtnView;

  constructor(onPlus: () => void) {
    this.view = new BasketProductPlusBtnView();
    new BasketProductPlusBtnService(this.view, onPlus);
  }
}

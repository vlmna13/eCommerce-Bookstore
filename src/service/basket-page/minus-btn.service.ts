import type BasketProductMinusBtnView from '../../view/basket-page/basket-product/minus-btn.view';

export default class BasketProductMinusBtnService {
  constructor(view: BasketProductMinusBtnView, onMinus: () => void) {
    view.getNode().addEventListener('click', () => {
      onMinus();
    });
  }
}

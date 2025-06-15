import type BasketProductPlusBtnView from '../../view/basket-page/basket-product/plus-btn.view';

export default class BasketProductPlusBtnService {
  constructor(view: BasketProductPlusBtnView, onPlus: () => void) {
    view.getNode().addEventListener('click', () => {
      onPlus();
    });
  }
}

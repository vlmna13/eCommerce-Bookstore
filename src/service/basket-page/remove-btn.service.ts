import type BasketProductRemoveBtnView from '../../view/basket-page/basket-product/remove-btn.view';

export default class BasketProductRemoveBtnService {
  constructor(view: BasketProductRemoveBtnView, onRemove: () => void) {
    view.getNode().addEventListener('click', () => {
      onRemove();
    });
  }
}

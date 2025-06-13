import ActionResponseMessageView from '../../shared/action-response-modal/view/action-response-message.view';
import applyCodeToCart from '../../shared/commerce-tools/promo-methods';
import type PromoFieldView from '../../view/basket-page/promo-field.view';

export default class PromoFieldService {
  constructor(promoField: PromoFieldView) {
    promoField.sumbitPromoBtn.getNode().addEventListener('click', (event) => {
      event.preventDefault();
      applyCodeToCart(promoField.getInputNode().value)
        .then((result) => {
          console.log('Cart after applied discount:', result);
          new ActionResponseMessageView('Discount applied!').showPositive();
        })
        .catch((error) => {
          console.log(error);
          new ActionResponseMessageView(
            `Couldn't apply discount.`
          ).showNegative();
        });
    });
  }
}

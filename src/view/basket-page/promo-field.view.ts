import BaseComponent from '../../shared/base-component';
import { InputFieldView } from '../../shared/input-field.view';

export default class PromoFieldView extends InputFieldView {
  public sumbitPromoBtn: BaseComponent<'button'>;

  constructor() {
    super('Enter promocode', '20% OFF: RSSDONE', 'text');
    this.sumbitPromoBtn = new BaseComponent({
      tag: 'button',
      className: ['promo-submit-btn', 'btn'],
      content: 'Apply',
    });

    this.getNode().append(this.sumbitPromoBtn.getNode());
  }
}

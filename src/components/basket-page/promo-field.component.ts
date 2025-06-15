import PromoFieldService from '../../service/basket-page/promo-field.service';
import PromoFieldView from '../../view/basket-page/promo-field.view';

export default class PromoFieldComponent {
  public view: PromoFieldView;

  constructor() {
    this.view = new PromoFieldView();
    new PromoFieldService(this.view);
  }
}

import SetDefaultShippingBtnService from '../../../../service/user-profile-page/edit-profile-modal/addresses-section/set-default-shipping-btn.service';
import SetDefaultShippingBtnView from '../../../../view/user-profile-page/edit-profile-modal/addresses-section/set-default-shipping-btn.view';

export default class SetDefaultShippingBtnComponent {
  public btn: SetDefaultShippingBtnView;

  constructor(addressId: string) {
    this.btn = new SetDefaultShippingBtnView();
    new SetDefaultShippingBtnService(this.btn, addressId);
  }
}

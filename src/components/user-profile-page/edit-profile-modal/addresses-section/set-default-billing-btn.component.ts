import SetDefaultBillingBtnService from '../../../../service/user-profile-page/edit-profile-modal/addresses-section/set-default-billing-btn.service';
import SetDefaultBillingBtnView from '../../../../view/user-profile-page/edit-profile-modal/addresses-section/set-default-billing-btn.view';

export default class SetDefaultBillingBtnComponent {
  public btn: SetDefaultBillingBtnView;

  constructor(addressId: string) {
    this.btn = new SetDefaultBillingBtnView();
    new SetDefaultBillingBtnService(this.btn, addressId);
  }
}

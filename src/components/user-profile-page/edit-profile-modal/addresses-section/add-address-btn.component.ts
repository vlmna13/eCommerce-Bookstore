import AddAddressBtnService from '../../../../service/user-profile-page/edit-profile-modal/addresses-section/add-address-btn.service';
import AddAddressBtnView from '../../../../view/user-profile-page/edit-profile-modal/addresses-section/add-address-btn.view';
import type AddEditAddressView from '../../../../view/user-profile-page/edit-profile-modal/addresses-section/add-edit-address.view';

export default class AddAddressBtnComponent {
  public btn: AddAddressBtnView;

  constructor(addressField: AddEditAddressView) {
    this.btn = new AddAddressBtnView();
    new AddAddressBtnService(this.btn, addressField);
  }
}

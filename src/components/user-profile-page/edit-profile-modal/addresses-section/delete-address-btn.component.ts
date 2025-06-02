import DeleteAddressBtnService from '../../../../service/user-profile-page/edit-profile-modal/addresses-section/delete-address-btn.service';
import DeleteAddressBtnView from '../../../../view/user-profile-page/edit-profile-modal/addresses-section/delete-address-btn.view';

export default class DeleteAddressBtnComponent {
  public btn: DeleteAddressBtnView;

  constructor(addressId: string) {
    this.btn = new DeleteAddressBtnView();
    new DeleteAddressBtnService(this.btn, addressId);
  }
}

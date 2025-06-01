import EditAddressesBtnService from '../../../service/user-profile-page/edit-profile-modal/edit-addresses-btn.service';
import EditAddressesBtnView from '../../../view/user-profile-page/edit-profile-modal/edit-addresses-btn.view';

export default class EditAddressesBtnComponent {
  public btn: EditAddressesBtnView;

  constructor(routeFunction: () => void) {
    this.btn = new EditAddressesBtnView(routeFunction);
    new EditAddressesBtnService(this.btn);
  }
}

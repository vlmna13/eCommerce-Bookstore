import ChangePasswordService from '../../../service/user-profile-page/edit-profile-modal/change-password.service';
import ChangePasswordView from '../../../view/user-profile-page/edit-profile-modal/change-password.view';
import type EditModalContainerView from '../../../view/user-profile-page/edit-profile-modal/edit-modal-container.view';

export default class ChangePasswordComponent {
  public section: ChangePasswordView;

  constructor(editModalContainer: EditModalContainerView) {
    this.section = new ChangePasswordView();
    new ChangePasswordService(this.section, editModalContainer);
  }
}

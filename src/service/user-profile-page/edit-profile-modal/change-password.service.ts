import type ChangePasswordView from '../../../view/user-profile-page/edit-profile-modal/change-password.view';
import type EditModalContainerView from '../../../view/user-profile-page/edit-profile-modal/edit-modal-container.view';

export default class ChangePasswordService {
  constructor(
    changePasswordView: ChangePasswordView,
    editModalContainer: EditModalContainerView
  ) {
    changePasswordView.getInputNode().addEventListener('input', () => {
      console.log('huh');
      console.log(editModalContainer);
    });
  }
}

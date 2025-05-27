import CloseModalBtnService from '../../../service/user-profile-page/edit-profile-modal/close-modal-btn.service';
import CloseModalBtnView from '../../../view/user-profile-page/edit-profile-modal/close-modal-btn.view';
import type EditModalContainerView from '../../../view/user-profile-page/edit-profile-modal/edit-modal-container.view';

export default class CloseModalBtnComponent {
  public btn: CloseModalBtnView;

  constructor(modalInstance: EditModalContainerView) {
    this.btn = new CloseModalBtnView();
    new CloseModalBtnService(this.btn, modalInstance);
  }
}

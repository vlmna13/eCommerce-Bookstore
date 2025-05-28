import type CloseModalBtnView from '../../../view/user-profile-page/edit-profile-modal/close-modal-btn.view';
import type EditModalContainerView from '../../../view/user-profile-page/edit-profile-modal/edit-modal-container.view';

export default class CloseModalBtnService {
  constructor(btn: CloseModalBtnView, modalInstance: EditModalContainerView) {
    btn.getNode().addEventListener('click', () => {
      modalInstance.destroy();
    });
  }
}

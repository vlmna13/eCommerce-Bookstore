import type EditInfoBtnView from '../../view/user-profile-page/edit-info-btn.view';
import type EditModalContainerView from '../../view/user-profile-page/edit-profile-modal/edit-modal-container.view';

export default class EditInfoBtnService {
  constructor(btn: EditInfoBtnView, modal: EditModalContainerView) {
    btn.getNode().addEventListener('click', () => {
      modal.show();
    });
  }
}

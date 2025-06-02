import EditInfoBtnService from '../../service/user-profile-page/edit-info-btn.service';
import EditInfoBtnView from '../../view/user-profile-page/edit-info-btn.view';
import type EditModalContainerView from '../../view/user-profile-page/edit-profile-modal/edit-modal-container.view';

export default class EditInfoBtnComponent {
  public btnNode: EditInfoBtnView;

  constructor(parent: HTMLElement, modal: EditModalContainerView) {
    this.btnNode = new EditInfoBtnView(parent);
    new EditInfoBtnService(this.btnNode, modal);
  }
}

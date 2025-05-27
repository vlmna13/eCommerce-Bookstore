import EditInfoBtnService from '../../service/user-profile-page/edit-info-btn.service';
import EditInfoBtnView from '../../view/user-profile-page/edit-info-btn.view';

export default class EditInfoBtnComponent {
  public btnNode: EditInfoBtnView;

  constructor(parent: HTMLElement) {
    this.btnNode = new EditInfoBtnView(parent);
    new EditInfoBtnService(this.btnNode);
  }
}

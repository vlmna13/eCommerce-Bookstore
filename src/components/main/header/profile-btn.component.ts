import ProfileBtnService from '../../../service/main/header/profile-btn.service';
import ProfileBtnView from '../../../view/main/header/profile-btn.view';

export default class ProfileBtnComponent {
  public profileBtnView: ProfileBtnView;

  constructor() {
    this.profileBtnView = new ProfileBtnView();
    new ProfileBtnService(this.profileBtnView);
  }
}

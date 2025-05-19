import type ProfileBtnView from '../../../view/main/header/profile-btn.view';

export default class ProfileBtnService {
  constructor(profileBtn: ProfileBtnView) {
    profileBtn
      .getNode()
      .addEventListener('click', () => console.log('Open profile page'));
  }
}

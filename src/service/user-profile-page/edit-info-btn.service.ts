import type EditInfoBtnView from '../../view/user-profile-page/edit-info-btn.view';

export default class EditInfoBtnService {
  constructor(btn: EditInfoBtnView) {
    btn.getNode().addEventListener('click', () => {
      console.log('Open edit info modal');
    });
  }
}

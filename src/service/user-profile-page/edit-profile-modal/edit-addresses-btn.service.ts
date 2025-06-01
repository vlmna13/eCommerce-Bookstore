import type EditAddressesBtnView from '../../../view/user-profile-page/edit-profile-modal/edit-addresses-btn.view';
import User from '../../../shared/commerce-tools/user';

export default class EditAddressesBtnService {
  constructor(btn: EditAddressesBtnView) {
    btn.getNode().addEventListener('click', () => {
      console.log('Addresses array', User.getInstance().addresses);
    });
  }
}

import type RegistrationBtnView from '../../../view/main/header/registration-btn.view';

export default class RegistrationBtnService {
  constructor(registrationBtn: RegistrationBtnView) {
    registrationBtn
      .getNode()
      .addEventListener('click', () =>
        console.log('route to Registration Page')
      );
  }
}

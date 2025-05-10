import RegistrationBtnService from '../../../service/main/header/registration-btn.service';
import RegistrationBtnView from '../../../view/main/header/registration-btn.view';

export default class RegistrationBtnComponent {
  public registrationBtnView: RegistrationBtnView;

  constructor() {
    this.registrationBtnView = new RegistrationBtnView();
    new RegistrationBtnService(this.registrationBtnView);
  }
}

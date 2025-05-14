import LoginLinkService from '../service/registration-page/login-link.service';
import RegistrationService from '../service/registration-page/registration.service';
import RegistrationContainerView from '../view/registration-page/registration-container';

export default class RegistrationPage {
  private registrationContainerView: RegistrationContainerView;

  constructor() {
    this.registrationContainerView = new RegistrationContainerView();
    new RegistrationService(this.registrationContainerView.getFormView());
    new LoginLinkService(this.registrationContainerView.getHeaderView());
  }

  public showPage(): void {
    document.body.append(this.registrationContainerView.getNode());
  }

  public destroy(): void {
    this.registrationContainerView.destroy();
  }
}

import RegistrationContainerView from '../view/registration-page/registration-container';

export default class RegistrationPage {
  private registrationContainerView: RegistrationContainerView;

  constructor() {
    this.registrationContainerView = new RegistrationContainerView();
  }

  public showPage(): void {
    document.body.append(this.registrationContainerView.getNode());
  }

  public destroy(): void {
    this.registrationContainerView.destroy();
  }
}

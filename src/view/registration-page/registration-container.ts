import BaseComponent from '../../shared/base-component';
import './registration-form.css';
import RegistrationFormView from './registration-form.view';

export default class RegistrationContainerView extends BaseComponent<'section'> {
  private registrationFormView: RegistrationFormView;

  constructor() {
    super({
      tag: 'section',
      className: ['registration-container'],
    });

    this.registrationFormView = new RegistrationFormView();
    this.render();
  }

  public getFormView(): RegistrationFormView {
    return this.registrationFormView;
  }

  private render(): void {
    this.getNode().append(this.registrationFormView.getNode());
  }
}

import BaseComponent from '../../shared/base-component';
import { FormHeaderView } from '../../shared/form-header.view';
import './registration-form.css';
import RegistrationFormView from './registration-form.view';

export default class RegistrationContainerView extends BaseComponent<'section'> {
  private registrationFormView: RegistrationFormView;
  private registrationHeader: FormHeaderView;

  constructor() {
    super({
      tag: 'section',
      className: ['registration-container'],
    });
    this.registrationHeader = new FormHeaderView({
      title: 'Sign up',
      subtitle: 'If you already have an account you can ',
      linkText: 'Login here!',
      linkHref: '/login',
    });
    this.registrationFormView = new RegistrationFormView();
    this.render();
  }

  public getFormView(): RegistrationFormView {
    return this.registrationFormView;
  }

  public getHeaderView(): FormHeaderView {
    return this.registrationHeader;
  }

  private render(): void {
    this.getNode().append(this.registrationHeader.getNode());
    this.getNode().append(this.registrationFormView.getNode());
  }
}

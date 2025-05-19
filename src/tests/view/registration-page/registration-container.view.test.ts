import { FormHeaderView } from '../../../shared/form-header.view';
import RegistrationContainerView from '../../../view/registration-page/registration-container';
import RegistrationFormView from '../../../view/registration-page/registration-form.view';

describe('RegistrationContainerView', () => {
  const registrationContainer = new RegistrationContainerView();

  it('should create element with proper class', () => {
    expect(registrationContainer.getNode().tagName).toBe('SECTION');
    expect(registrationContainer.getNode().className).toBe(
      'registration-container'
    );
  });

  it('getFormView() should return RegistrationFormView', () => {
    expect(registrationContainer.getFormView()).toBeInstanceOf(
      RegistrationFormView
    );
  });

  it('getHeaderView() should return FormHeaderView', () => {
    expect(registrationContainer.getHeaderView()).toBeInstanceOf(
      FormHeaderView
    );
  });
});

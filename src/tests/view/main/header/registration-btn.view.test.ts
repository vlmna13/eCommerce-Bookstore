import RegistrationBtnView from '../../../../view/main/header/registration-btn.view';

describe('RegistrationBtnView', () => {
  const registrationBtn = new RegistrationBtnView();

  it('should create button element with proper class and text content', () => {
    expect(registrationBtn.getNode().className).toBe('registration-btn');
    expect(registrationBtn.getNode().textContent).toBe('Register');
  });

  it('show() and hide() should toggle "hidden class"', () => {
    registrationBtn.hide();
    expect(registrationBtn.getNode().classList.contains('hidden')).toBeTruthy();
    registrationBtn.show();
    expect(registrationBtn.getNode().classList.contains('hidden')).toBeFalsy();
  });
});

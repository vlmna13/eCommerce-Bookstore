import RegistrationFormView from '../../../view/registration-page/registration-form.view';

describe('RegistrationFromView', () => {
  const registrationForm = new RegistrationFormView();

  it('showAdditionalFields() should change display style to "flex"', () => {
    registrationForm.showAdditionalFields();

    expect(
      registrationForm.fields.additionalStreet.getNode().style.display
    ).toBe('flex');
    expect(registrationForm.fields.additionalCity.getNode().style.display).toBe(
      'flex'
    );
    expect(
      registrationForm.fields.additionalPostalCode.getNode().style.display
    ).toBe('flex');
    expect(
      registrationForm.fields.additionalCountry.getNode().style.display
    ).toBe('flex');
  });

  it('hideAdditionalFields() should change display style to "none"', () => {
    registrationForm.hideAdditionalFields();

    expect(
      registrationForm.fields.additionalStreet.getNode().style.display
    ).toBe('none');
    expect(registrationForm.fields.additionalCity.getNode().style.display).toBe(
      'none'
    );
    expect(
      registrationForm.fields.additionalPostalCode.getNode().style.display
    ).toBe('none');
    expect(
      registrationForm.fields.additionalCountry.getNode().style.display
    ).toBe('none');
  });
});

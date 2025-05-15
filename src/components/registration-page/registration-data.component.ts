import type { RegistrationFormData } from '../../shared/types';
import type RegistrationFormView from '../../view/registration-page/registration-form.view';

export default class RegistrationDataComponent {
  public static getFormData(
    fields: RegistrationFormView['fields'],
    isDefaultAddress: boolean
  ): RegistrationFormData {
    const address = {
      street: fields.street.getInputNode().value,
      city: fields.city.getInputNode().value,
      postalCode: fields.postalCode.getInputNode().value,
      country: fields.country.getSelectNode().value,
    };
    let additionalAddress = null;

    if (isDefaultAddress) {
      additionalAddress = { ...address };
    } else {
      additionalAddress =
        fields.additionalStreet &&
        fields.additionalStreet.getInputNode().value.trim() &&
        fields.additionalCity &&
        fields.additionalCity.getInputNode().value.trim() &&
        fields.additionalPostalCode &&
        fields.additionalPostalCode.getInputNode().value.trim() &&
        fields.additionalCountry
          ? {
              street: fields.additionalStreet.getInputNode().value,
              city: fields.additionalCity.getInputNode().value,
              postalCode: fields.additionalPostalCode.getInputNode().value,
              country: fields.additionalCountry.getSelectNode().value,
            }
          : null;
    }
    const addresses = [address];
    if (additionalAddress) {
      addresses.push(additionalAddress);
    }
    return {
      email: fields.email.getInputNode().value,
      password: fields.password.getInputNode().value,
      firstName: fields.firstName.getInputNode().value,
      lastName: fields.lastName.getInputNode().value,
      dateOfBirth: fields.dateOfBirth.getInputNode().value,
      address: addresses,
    };
  }
}

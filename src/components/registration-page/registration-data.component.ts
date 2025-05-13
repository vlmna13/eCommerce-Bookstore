import type { RegistrationFormData } from '../../shared/types';
import type RegistrationFormView from '../../view/registration-page/registration-form.view';

export default class RegistrationDataComponent {
  public static getFormData(
    fields: RegistrationFormView['fields']
  ): RegistrationFormData {
    const address = {
      street: fields.street.getInputNode().value,
      city: fields.city.getInputNode().value,
      postalCode: fields.postalCode.getInputNode().value,
      country: fields.country.getSelectNode().value,
    };

    return {
      email: fields.email.getInputNode().value,
      password: fields.password.getInputNode().value,
      firstName: fields.firstName.getInputNode().value,
      lastName: fields.lastName.getInputNode().value,
      dateOfBirth: fields.dateOfBirth.getInputNode().value,
      address: [address],
    };
  }
}

import type { RegistrationFormData } from '../../shared/types';
import type RegistrationFormView from '../../view/registration-page/registration-form.view';

export default class RegistrationDataComponent {
  public static getCountryCode(countryName: string): string {
    if (countryName === 'Belarus') return 'BY';
    if (countryName === 'Ukraine') return 'UA';
    if (countryName === 'Poland') return 'PL';
    if (countryName === 'Russia') return 'RU';
    throw new Error(`Invalid country name: ${countryName}`);
  }

  public static getFormData(
    fields: RegistrationFormView['fields'],
    isDefaultAddress: boolean
  ): RegistrationFormData {
    const address = {
      street: fields.street.getInputNode().value,
      city: fields.city.getInputNode().value,
      postalCode: fields.postalCode.getInputNode().value,
      country: this.getCountryCode(fields.country.getSelectNode().value), // Преобразуем название страны в код
    };

    let additionalAddress = null;

    if (!isDefaultAddress) {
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
              country: this.getCountryCode(
                fields.additionalCountry.getSelectNode().value
              ), // Преобразуем название страны в код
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
      defaultShippingAddress: 0, // Первый адрес — доставка
      defaultBillingAddress: additionalAddress ? 1 : 0, // Второй адрес — выставление счёта, если он есть
    };
  }
}

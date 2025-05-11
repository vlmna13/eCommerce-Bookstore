import { VALIDATION_REGISTRATION_PAGE } from '../../shared/enum';

export default class RegistrationModel {
  private static emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  private static passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  private static nameRegex = /^[a-zA-Zа-яА-ЯёЁ]+$/;
  private static postalCodeRegex: Record<string, RegExp> = {
    Belarus: /^\d{6}$/,
    Russia: /^\d{6}$/,
    Ukraine: /^\d{5}$/,
    Poland: /^\d{2}-\d{3}$/,
  };

  public static validateEmail(email: string): string | null {
    return RegistrationModel.emailRegex.test(email)
      ? null
      : VALIDATION_REGISTRATION_PAGE.EMAIL;
  }

  public static validatePassword(password: string): string | null {
    return RegistrationModel.passwordRegex.test(password)
      ? null
      : VALIDATION_REGISTRATION_PAGE.PASSWORD;
  }

  public static validateName(name: string): string | null {
    return RegistrationModel.nameRegex.test(name)
      ? null
      : VALIDATION_REGISTRATION_PAGE.NAME;
  }

  public static validateDateOfBirth(date: string): string | null {
    const birthDate = new Date(date);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    return age > 13 || (age === 13 && monthDiff >= 0)
      ? null
      : VALIDATION_REGISTRATION_PAGE.BIRTH_DATE;
  }
  public static validateStreet(street: string): string | null {
    return street.trim().length > 0
      ? null
      : VALIDATION_REGISTRATION_PAGE.STREET;
  }

  public static validateCity(city: string): string | null {
    return RegistrationModel.nameRegex.test(city)
      ? null
      : VALIDATION_REGISTRATION_PAGE.CITY;
  }

  public static validatePostalCode(
    postalCode: string,
    country: string
  ): string | null {
    const regex = RegistrationModel.postalCodeRegex[country];
    if (!regex) {
      return `${VALIDATION_REGISTRATION_PAGE.POSTAL_CODE_UNSUPPORTED}${country}`;
    }
    return regex.test(postalCode)
      ? null
      : `${VALIDATION_REGISTRATION_PAGE.POSTAL_CODE_INVALID}${country}`;
  }

  public static validateCountry(
    country: string,
    validCountries: string[]
  ): string | null {
    return validCountries.includes(country)
      ? null
      : VALIDATION_REGISTRATION_PAGE.COUNTRY;
  }
}

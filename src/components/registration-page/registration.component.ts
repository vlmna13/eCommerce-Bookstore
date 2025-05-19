import { VALIDATION_REGISTRATION_PAGE } from '../../shared/enum';

export default class RegistrationComponent {
  private emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  private passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  private nameRegex = /^[a-zA-Zа-яА-ЯёЁ]+$/;
  private postalCodeRegex: Record<string, RegExp> = {
    Belarus: /^\d{6}$/,
    Russia: /^\d{6}$/,
    Ukraine: /^\d{5}$/,
    Poland: /^\d{2}-\d{3}$/,
  };
  private minAge = 13;
  private minLength = 0;

  public validateEmail(email: string): string | null {
    return this.emailRegex.test(email)
      ? null
      : VALIDATION_REGISTRATION_PAGE.EMAIL;
  }

  // public validatePassword(password: string): string | null {
  //   return this.passwordRegex.test(password)
  //     ? null
  //     : VALIDATION_REGISTRATION_PAGE.PASSWORD;
  // }
  public validatePassword(password: string): string | null {
    if (password.startsWith(' ') || password.endsWith(' ')) {
      return 'Password cannot start or end with a space.';
    }
    return this.passwordRegex.test(password)
      ? null
      : VALIDATION_REGISTRATION_PAGE.PASSWORD;
  }

  public validateName(name: string): string | null {
    return this.nameRegex.test(name) ? null : VALIDATION_REGISTRATION_PAGE.NAME;
  }

  public validateDateOfBirth(date: string): string | null {
    const birthDate = new Date(date);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    return age > this.minAge || (age === this.minAge && monthDiff >= 0)
      ? null
      : VALIDATION_REGISTRATION_PAGE.BIRTH_DATE;
  }

  public validateStreet(street: string): string | null {
    return street.trim().length > this.minLength
      ? null
      : VALIDATION_REGISTRATION_PAGE.STREET;
  }

  public validateCity(city: string): string | null {
    return this.nameRegex.test(city) ? null : VALIDATION_REGISTRATION_PAGE.CITY;
  }

  public validatePostalCode(
    postalCode: string,
    country: string
  ): string | null {
    const regex = this.postalCodeRegex[country];
    if (!regex) {
      return null;
    }
    return regex.test(postalCode)
      ? null
      : `${VALIDATION_REGISTRATION_PAGE.POSTAL_CODE_INVALID}${country}`;
  }
}

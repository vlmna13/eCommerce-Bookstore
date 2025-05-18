import { VALIDATION_REGISTRATION_PAGE, APP_ROUTES } from '../../shared/enum';

describe('Enums', () => {
  it('should have correct VALIDATION_REGISTRATION_PAGE values', () => {
    expect(VALIDATION_REGISTRATION_PAGE).toEqual({
      EMAIL: 'Invalid email format',
      PASSWORD:
        'Password must be at least 8 characters long, include 1 uppercase letter, 1 lowercase letter, and 1 number',
      NAME: 'Name must contain only letters',
      BIRTH_DATE: 'You must be at least 13 years old',
      STREET: 'Street cannot be empty',
      CITY: 'City must contain only letters',
      POSTAL_CODE_UNSUPPORTED: 'Postal code validation is not supported for ',
      POSTAL_CODE_INVALID: 'Invalid postal code format for ',
    });
  });

  it('should have correct APP_ROUTES values', () => {
    expect(APP_ROUTES).toEqual({
      main: 'main',
      login: 'login',
      registration: 'registration',
      error: '404',
    });
  });
});

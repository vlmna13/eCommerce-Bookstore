export enum VALIDATION_REGISTRATION_PAGE {
  EMAIL = 'Invalid email format',
  PASSWORD = 'Password must be at least 8 characters long, include 1 uppercase letter, 1 lowercase letter, and 1 number',
  NAME = 'Name must contain only letters',
  BIRTHDATE = 'You must be at least 13 years old',
  STREET = 'Street cannot be empty',
  CITY = 'City must contain only letters',
  POSTALCODE_UNSUPPORTED = 'Postal code validation is not supported for ',
  POSTALCODE_INVALID = 'Invalid postal code format for ',
  COUNTRY = 'Invalid country selected',
}

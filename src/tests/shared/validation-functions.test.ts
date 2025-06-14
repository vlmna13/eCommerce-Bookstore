import {
  validateDateOfBirth,
  validateEmailStrict,
  validateName,
} from '../../shared/validation-functions';

describe('validateEmailStrict', () => {
  it('should return true for proper formatted email', () => {
    expect(validateEmailStrict('user@email.com')).toBeTruthy();
  });

  it('should return false for poorly formatted email', () => {
    expect(validateEmailStrict('')).toBeFalsy();
    expect(validateEmailStrict('email.com')).toBeFalsy();
    expect(validateEmailStrict('почта@com.com')).toBeFalsy();
    expect(validateEmailStrict('bad @mail.com')).toBeFalsy();
    expect(validateEmailStrict('another@supermail. com')).toBeFalsy();
  });
});

describe('validateName', () => {
  it('should return true for properly formatted name', () => {
    expect(validateName('Skebob')).toBeTruthy();
  });

  it('should return false for poorly formatted name', () => {
    expect(validateName('')).toBeFalsy();
    expect(validateName('email.com')).toBeFalsy();
    expect(validateName('Sm ak')).toBeFalsy();
  });
});

describe('validateDateOfBirth', () => {
  it('should return true if older than 13 years old', () => {
    expect(validateDateOfBirth('2000-10-10')).toBeTruthy();
  });

  it('should return false if younger than 13 years old', () => {
    expect(validateDateOfBirth('2020-10-10')).toBeFalsy();
  });
});

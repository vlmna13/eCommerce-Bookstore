import type { SelectFieldView } from '../view/registration-page/select-field.view';
import type { InputFieldView } from './input-field.view';

const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const regexName = /^[a-zA-Zа-яА-ЯёЁ]+$/;
const regexPostalCode: Record<string, RegExp> = {
  BY: /^\d{6}$/,
  RU: /^\d{6}$/,
  UA: /^\d{5}$/,
  PL: /^\d{2}-\d{3}$/,
};

const INVALID_CITY_OR_STREET = `Shouldn't container spaces, numbers and consist only of letters`;
const INVALID_POSTAL_CODE = `Postal code doesn't match the country format`;

export function validateEmailStrict(email: string): boolean {
  return regexEmail.test(email);
}

export function validateName(name: string): boolean {
  return regexName.test(name);
}

export function validateDateOfBirth(date: string): boolean {
  const inputDate = new Date(date);
  if (Number.isNaN(inputDate.getTime())) return false;

  const today = new Date();
  const minAgeDate = new Date(
    today.getFullYear() - 13,
    today.getMonth(),
    today.getDate()
  );

  return inputDate <= minAgeDate;
}

export function validatePassword(password: string): boolean {
  const regex =
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)[A-Za-z\d!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]{8,}$/;
  return regex.test(password);
}

export function validateAddress(
  cityInput: InputFieldView,
  street: InputFieldView,
  postalCodeInput: InputFieldView,
  countryInput: SelectFieldView,
  btn: HTMLButtonElement
): () => void {
  return () => {
    const validCity = validateName(cityInput.getInputNode().value);
    if (validCity === false) {
      cityInput.setError(INVALID_CITY_OR_STREET);
    } else {
      cityInput.setError(null);
    }

    const validStreet = validateName(street.getInputNode().value);
    if (validStreet === false) {
      street.setError(INVALID_CITY_OR_STREET);
    } else {
      street.setError(null);
    }

    const validPostalCode = validatePostalCode(
      postalCodeInput.getInputNode().value,
      countryInput.getSelectNode().value
    );
    if (validPostalCode === false) {
      postalCodeInput.setError(INVALID_POSTAL_CODE);
    } else {
      postalCodeInput.setError(null);
    }

    btn.disabled = validCity && validStreet && validPostalCode ? false : true;
  };
}

function validatePostalCode(postalCode: string, country: string): boolean {
  const regex = regexPostalCode[country];
  return regex.test(postalCode);
}

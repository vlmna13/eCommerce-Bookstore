const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const regexName = /^[a-zA-Zа-яА-ЯёЁ]+$/;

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

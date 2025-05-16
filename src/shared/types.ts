export type componentProps<T extends keyof HTMLElementTagNameMap> = {
  parentNode?: HTMLElement;
  tag: T;
  className: string[];
  content?: string;
  event?: {
    type: keyof HTMLElementEventMap;
    callback: (event?: Event) => void;
  };
};
export type Address = {
  street: string;
  city: string;
  postalCode: string;
  country: string;
};

export type RegistrationFormData = {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  address: Address[];
  defaultShippingAddress: number; // Индекс адреса доставки
  defaultBillingAddress: number; // Индекс адреса для выставления счёта
};

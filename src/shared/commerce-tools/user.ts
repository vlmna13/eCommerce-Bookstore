import type { Address } from '@commercetools/platform-sdk';

class User {
  private static instance: User;

  public email: string | null = null;
  public firstName: string | null = null;
  public lastName: string | null = null;
  public id: string | null = null;
  public isEmailVerified: boolean = false;
  public password: string | null = null;
  public version: number | null = null;
  public createdAt: string | null = null;
  public lastModifiedAt: string | null = null;
  public authenticationMode: string | null = null;
  public stores: string[] = [];
  public addresses: {
    id: string;
    streetName: string;
    city: string;
    postalCode: string;
    country: string;
  }[] = [];
  public birthday: string | null = null;

  private constructor() {}

  public static getInstance(): User {
    if (!User.instance) {
      User.instance = new User();
    }
    return User.instance;
  }

  // метод для обновления данных пользователя
  public createUser(data: {
    email: string;
    firstName: string;
    lastName: string;
    id: string;
    isEmailVerified: boolean;
    password: string;
    version: number;
    createdAt: string;
    lastModifiedAt: string;
    authenticationMode: string;
    stores: string[];
    addresses: {
      id: string;
      streetName: string;
      city: string;
      postalCode: string;
      country: string;
    }[];
    birthday: string;
  }): void {
    this.email = data.email;
    this.firstName = data.firstName;
    this.lastName = data.lastName;
    this.id = data.id;
    this.isEmailVerified = data.isEmailVerified;
    this.password = data.password;
    this.version = data.version;
    this.createdAt = data.createdAt;
    this.lastModifiedAt = data.lastModifiedAt;
    this.authenticationMode = data.authenticationMode;
    this.stores = data.stores;
    this.addresses = data.addresses;
    this.birthday = data.birthday;
  }

  // метод для очистки данных пользователя (например, при выходе из системы)
  public clearUser(): void {
    this.email = null;
    this.firstName = null;
    this.lastName = null;
    this.id = null;
    this.isEmailVerified = false;
    this.password = null;
    this.version = null;
    this.createdAt = null;
    this.lastModifiedAt = null;
    this.authenticationMode = null;
    this.stores = [];
    this.addresses = [];
    this.birthday = null;
  }
  public isAuthenticated(): boolean {
    return this.email !== null;
  }

  public updateAddresses(addresses: Address[]): void {
    this.addresses = [];

    addresses.forEach((address) => {
      const newAddress = {
        id: address.id || '',
        streetName: address.streetName || '',
        city: address.city || '',
        postalCode: address.postalCode || '',
        country: address.country || '',
      };

      this.addresses.push(newAddress);
    });
  }
}

export default User;

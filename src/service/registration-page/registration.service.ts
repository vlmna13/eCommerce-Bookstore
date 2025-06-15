import RegistrationDataComponent from '../../components/registration-page/registration-data.component';
import RegistrationComponent from '../../components/registration-page/registration.component';
import AppRouter from '../../shared/app-router';
import { registerUser } from '../../shared/commerce-tools/client-methods';
import {
  addProductToCart,
  BOOK_ID,
  removeProductFromCart,
} from '../../shared/commerce-tools/product-methods';
import User from '../../shared/commerce-tools/user';
import { APP_ROUTES } from '../../shared/enum';
import { InputFieldView } from '../../shared/input-field.view';
import NavigationView from '../../view/main/header/navigation.view';
import type RegistrationFormView from '../../view/registration-page/registration-form.view';

export const COUNTRYS_CODE = {
  Belarus: 'BY',
  Ukraine: 'UA',
  Poland: 'PL',
  Russia: 'RU',
};

export default class RegistrationService {
  private model: RegistrationComponent;
  private view: RegistrationFormView;

  constructor(formView: RegistrationFormView) {
    this.model = new RegistrationComponent();
    this.view = formView;
    this.initialize();
  }
  private initialize(): void {
    this.addInputListeners();
    this.view.getNode().addEventListener('submit', (event) => {
      event.preventDefault();
      this.handleSubmit(event).catch((error) => {
        console.error('Error in handleSubmit:', error);
      });
    });
    this.view.defaultAddressCheckbox
      .getCheckboxNode()
      .addEventListener('change', () => {
        this.toggleAdditionalAddressFields();
      });
  }

  private addInputListeners(): void {
    const fieldConfigs = this.getFieldConfigs();

    fieldConfigs.forEach(({ field, validator }) => {
      const fieldInstance = this.view.fields[field];
      if (fieldInstance) {
        fieldInstance.onInput((value) => {
          const error = validator(value);
          this.view.setFieldError(field, error);
          this.updateButtonState();
        });
      }
    });

    this.view.fields.country.onInput((value) => {
      const postalCode = this.view.fields.postalCode.getInputNode().value;
      const error = this.model.validatePostalCode(postalCode, value);
      this.view.setFieldError('postalCode', error);
      this.updateButtonState();
    });
    this.view.fields.additionalCountry.onInput((value) => {
      const additionalPostalCode =
        this.view.fields.additionalPostalCode.getInputNode().value;
      const error = this.model.validatePostalCode(additionalPostalCode, value);
      this.view.setFieldError('additionalPostalCode', error);
      this.updateButtonState();
    });
  }

  private toggleAdditionalAddressFields(): void {
    const isChecked = this.view.defaultAddressCheckbox.isChecked();
    const additionalFields: Array<
      | 'additionalStreet'
      | 'additionalCity'
      | 'additionalPostalCode'
      | 'additionalCountry'
    > = [
      'additionalStreet',
      'additionalCity',
      'additionalPostalCode',
      'additionalCountry',
    ];
    if (isChecked) {
      this.view.hideAdditionalFields();
      additionalFields.forEach((field) => {
        this.view.setFieldError(field, null);
      });
      this.updateButtonState();
    } else {
      this.view.showAdditionalFields();
      this.updateButtonState();
    }
  }

  private getFieldConfigs(): {
    field: keyof RegistrationFormView['fields'];
    validator: (value: string) => string | null;
  }[] {
    const configs: {
      field: keyof RegistrationFormView['fields'];
      validator: (value: string) => string | null;
    }[] = [
      {
        field: 'email',
        validator: (value: string): string | null =>
          this.model.validateEmail(value),
      },
      {
        field: 'password',
        validator: (value: string): string | null =>
          this.model.validatePassword(value),
      },
      {
        field: 'firstName',
        validator: (value: string): string | null =>
          this.model.validateName(value),
      },
      {
        field: 'lastName',
        validator: (value: string): string | null =>
          this.model.validateName(value),
      },
      {
        field: 'dateOfBirth',
        validator: (value: string): string | null =>
          this.model.validateDateOfBirth(value),
      },
      {
        field: 'street',
        validator: (value: string): string | null =>
          this.model.validateStreet(value),
      },
      {
        field: 'city',
        validator: (value: string): string | null =>
          this.model.validateCity(value),
      },
      {
        field: 'postalCode',
        validator: (value: string): string | null => {
          const country = this.view.fields.country.getSelectNode().value;
          return this.model.validatePostalCode(value, country);
        },
      },
      {
        field: 'additionalStreet',
        validator: (value: string): string | null =>
          this.model.validateStreet(value),
      },
      {
        field: 'additionalCity',
        validator: (value: string): string | null =>
          this.model.validateCity(value),
      },
      {
        field: 'additionalPostalCode',
        validator: (value: string): string | null => {
          const country =
            this.view.fields.additionalCountry?.getSelectNode().value || '';
          return this.model.validatePostalCode(value, country);
        },
      },
    ];

    return configs;
  }
  private isFormValid(): boolean {
    const fieldConfigs = this.getFieldConfigs();
    const isDefaultAddress = this.view.defaultAddressCheckbox.isChecked();

    for (const { field, validator } of fieldConfigs) {
      if (
        isDefaultAddress &&
        [
          'additionalStreet',
          'additionalCity',
          'additionalPostalCode',
          'additionalCountry',
        ].includes(field)
      ) {
        continue;
      }

      const fieldInstance = this.view.fields[field];
      if (fieldInstance instanceof InputFieldView) {
        const value = fieldInstance.getInputNode().value;
        const error = validator(value);
        if (error) {
          this.view.setFieldError(field, error);
          return false;
        }
      }
    }

    return true;
  }

  private updateButtonState(): void {
    if (this.isFormValid()) {
      this.view.submitButton.enable();
    } else {
      this.view.submitButton.disable();
    }
  }

  private handleSubmit = async (event: Event): Promise<void> => {
    event.preventDefault();

    if (!this.isFormValid()) {
      console.log('Form is invalid. Please correct the errors.');
      return;
    }
    console.log('Form submitted');

    const isDefaultAddress = this.view.defaultAddressCheckbox.isChecked();
    const formData = RegistrationDataComponent.getFormData(
      this.view.fields,
      isDefaultAddress
    );

    try {
      const response = await registerUser({
        email: formData.email,
        password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName,
        dateOfBirth: formData.dateOfBirth,
        addresses: formData.address.map((address) => ({
          streetName: address.street,
          city: address.city,
          postalCode: address.postalCode,
          country: address.country,
        })),
        defaultShippingAddress: formData.defaultShippingAddress,
        defaultBillingAddress: formData.defaultBillingAddress,
      });

      if (!response || !response.body || !response.body.customer) {
        throw new Error('Invalid response from server');
      }

      const user = User.getInstance();
      user.createUser({
        email: response.body.customer.email,
        firstName: response.body.customer.firstName || '',
        lastName: response.body.customer.lastName || '',
        id: response.body.customer.id,
        isEmailVerified: response.body.customer.isEmailVerified,
        password: formData.password,
        version: response.body.customer.version,
        createdAt: response.body.customer.createdAt,
        lastModifiedAt: response.body.customer.lastModifiedAt,
        authenticationMode: response.body.customer.authenticationMode,
        stores: response.body.customer.stores.map((store) => store.key || ''),
        addresses: response.body.customer.addresses.map((address) => ({
          id: address.id || '',
          streetName: address.streetName || '',
          city: address.city || '',
          postalCode: address.postalCode || '',
          country: address.country || '',
        })),
        birthday: response.body.customer.dateOfBirth || '',
      });

      await addProductToCart(BOOK_ID, 1);
      await removeProductFromCart(BOOK_ID);
      NavigationView.getInstance().toggleBtnsForAuthorizedUser(true);
      AppRouter.routeTo(APP_ROUTES.main);
    } catch (error) {
      this.handleRegistrationError(error);
    }
  };

  private handleRegistrationError(error: unknown): void {
    if (error instanceof Error) {
      console.error('Error during user registration:', error.message);
      if (error.message.includes('email already exists')) {
        this.view.setFieldError(
          'email',
          'An account with this email already exists. Please log in or use another email.'
        );
      } else if (error.message.includes('validation')) {
        this.view.serverErrorView.setServerError(
          'Invalid input detected. Please check your data and try again.'
        );
      }
    } else {
      this.view.serverErrorView.setServerError(
        'Something went wrong during registration. Please try again later.'
      );
    }
  }
}

import RegistrationDataComponent from '../../components/registration-page/registration-data.component';
import RegistrationComponent from '../../components/registration-page/registration.component';
import { InputFieldView } from '../../shared/input-field.view';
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
    this.view.getNode().addEventListener('submit', this.handleSubmit);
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
        });
      }
    });
  }

  private toggleAdditionalAddressFields(): void {
    const isChecked = this.view.defaultAddressCheckbox.isChecked();

    if (isChecked) {
      this.view.hideAdditionalFields();
    } else {
      this.view.showAdditionalFields();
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

  private handleSubmit = (event: Event): void => {
    event.preventDefault();
    if (!this.isFormValid()) {
      console.log('Form is invalid. Please correct the errors.');
      return;
    }
    const isDefaultAddress = this.view.defaultAddressCheckbox.isChecked();
    const formData = RegistrationDataComponent.getFormData(
      this.view.fields,
      isDefaultAddress
    );
    console.log('Request:', formData);
  };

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
}

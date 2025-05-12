import RegistrationDataComponent from '../../components/registration-page/registration-data.component';
import RegistrationComponent from '../../components/registration-page/registration.component';
import { InputFieldView } from '../../view/registration-page/input-field.view';
import type RegistrationFormView from '../../view/registration-page/registration-form.view';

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
  }

  private getFieldConfigs(): {
    field: keyof RegistrationFormView['fields'];
    validator: (value: string) => string | null;
  }[] {
    return [
      { field: 'email', validator: this.model.validateEmail.bind(this.model) },
      {
        field: 'password',
        validator: this.model.validatePassword.bind(this.model),
      },
      {
        field: 'firstName',
        validator: this.model.validateName.bind(this.model),
      },
      {
        field: 'lastName',
        validator: this.model.validateName.bind(this.model),
      },
      {
        field: 'dateOfBirth',
        validator: this.model.validateDateOfBirth.bind(this.model),
      },
      {
        field: 'street',
        validator: this.model.validateStreet.bind(this.model),
      },
      { field: 'city', validator: this.model.validateCity.bind(this.model) },
      {
        field: 'postalCode',
        validator: (value: string): string | null => {
          const country = this.view.fields.country.getSelectNode().value;
          return this.model.validatePostalCode(value, country);
        },
      },
    ];
  }

  private addInputListeners(): void {
    const fieldConfigs = this.getFieldConfigs();

    fieldConfigs.forEach(({ field, validator }) => {
      this.view.fields[field].onInput((value) => {
        const error = validator(value);
        this.view.setFieldError(field, error);
      });
    });

    this.view.fields.country.onInput((value) => {
      const postalCode = this.view.fields.postalCode.getInputNode().value;
      const error = this.model.validatePostalCode(postalCode, value);
      this.view.setFieldError('postalCode', error);
    });
  }

  private isFormValid(): boolean {
    const fieldConfigs = this.getFieldConfigs();
    for (const { field, validator } of fieldConfigs) {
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

  private handleSubmit = (event: Event): void => {
    event.preventDefault();
    if (!this.isFormValid()) {
      console.log('Form is invalid. Please correct the errors.');
      return;
    }
    const formData = RegistrationDataComponent.getFormData(this.view.fields);
    console.log('Request:', formData);
  };
}

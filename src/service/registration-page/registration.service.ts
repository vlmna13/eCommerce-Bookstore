import RegistrationModel from '../../components/registration-page/registration.component';
import type RegistrationFormView from '../../view/registration-page/registration-form.view';

export default class RegistrationService {
  private model: RegistrationModel;
  private view: RegistrationFormView;

  constructor(formView: RegistrationFormView) {
    this.model = new RegistrationModel();
    this.view = formView;
    this.initialize();
  }

  private initialize(): void {
    this.addInputListeners();
  }

  private addInputListeners(): void {
    const fieldConfigs: {
      field: keyof RegistrationFormView['fields'];
      validator: (value: string) => string | null;
    }[] = [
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
    ];
    fieldConfigs.forEach(({ field, validator }) => {
      this.view.fields[field].onInput((value) => {
        const error = validator(value);
        this.view.setFieldError(field, error);
      });
    });

    this.view.fields.postalCode.onInput((value) => {
      const country = this.view.fields.country.getSelectNode();
      const error = this.model.validatePostalCode(value, country.value);
      this.view.setFieldError('postalCode', error);
    });

    this.view.fields.country.onInput((value) => {
      const postalCode = this.view.fields.postalCode.getInputNode().value;
      const error = this.model.validatePostalCode(postalCode, value);
      this.view.setFieldError('postalCode', error);
    });
  }
}

import BaseComponent from '../../shared/base-component';
import { ToggleCheckboxComponent } from '../../shared/checkbox.component';
import { InputFieldView } from '../../shared/input-field.view';
import { SelectFieldView } from './select-field.view';
import { SubmitButtonView } from './submit-button.view';
export default class RegistrationFormView extends BaseComponent<'form'> {
  public fields: {
    email: InputFieldView;
    password: InputFieldView;
    firstName: InputFieldView;
    lastName: InputFieldView;
    dateOfBirth: InputFieldView;
    street: InputFieldView;
    city: InputFieldView;
    postalCode: InputFieldView;
    country: SelectFieldView;
  };
  private validCountries = ['Belarus', 'Russia', 'Ukraine', 'Poland'];

  constructor() {
    super({
      tag: 'form',
      className: ['registration-form'],
    });

    this.fields = {
      email: new InputFieldView('Email', 'Enter your email', 'email'),
      password: new InputFieldView(
        'Password',
        'Enter your password',
        'password'
      ),
      firstName: new InputFieldView(
        'First Name',
        'Enter your first name',
        'text'
      ),
      lastName: new InputFieldView('Last Name', 'Enter your last name', 'text'),
      dateOfBirth: new InputFieldView('Date of Birth', 'YYYY-MM-DD', 'date'),
      street: new InputFieldView('Street', 'Enter your street', 'text'),
      city: new InputFieldView('City', 'Enter your city', 'text'),
      postalCode: new InputFieldView(
        'Postal Code',
        'Enter your postal code',
        'text'
      ),
      country: new SelectFieldView('Country', this.validCountries),
    };
    this.render();
  }

  public setFieldError(
    fieldName: keyof typeof this.fields,
    message: string | null
  ): void {
    const field = this.fields[fieldName];
    if (field instanceof InputFieldView) {
      field.setError(message);
    }
  }

  private render(): void {
    Object.values(this.fields).forEach((field) => {
      this.getNode().append(field.getNode());
    });

    const defaultAddressCheckbox = new ToggleCheckboxComponent(
      this.getNode(),
      'Set as default address',
      () => {
        console.log('Checkbox state:', defaultAddressCheckbox.isChecked());
      }
    );
    this.getNode().append(defaultAddressCheckbox.getNode());

    const submitButton = new SubmitButtonView();
    this.getNode().append(submitButton.getNode());
  }
}

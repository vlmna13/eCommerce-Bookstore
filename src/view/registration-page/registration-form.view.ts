import BaseComponent from '../../shared/base-component';
import { ToggleCheckboxComponent } from '../../shared/checkbox.component';
import { InputFieldView } from '../../shared/input-field.view';
import { ServerErrorView } from './registration-server-error.view';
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
    additionalStreet: InputFieldView;
    additionalCity: InputFieldView;
    additionalPostalCode: InputFieldView;
    additionalCountry: SelectFieldView;
  };
  public defaultAddressCheckbox: ToggleCheckboxComponent;
  public passwordVisibilityCheckbox: ToggleCheckboxComponent; // Новый чекбокс
  public serverErrorView: ServerErrorView;
  public submitButton: SubmitButtonView;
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
      street: new InputFieldView(
        'Delivery Street',
        'Enter your street',
        'text'
      ),
      city: new InputFieldView('Delivery City', 'Enter your city', 'text'),
      postalCode: new InputFieldView(
        'Delivery Postal Code',
        'Enter your postal code',
        'text'
      ),
      country: new SelectFieldView('Delivery Country', this.validCountries),
      additionalStreet: new InputFieldView(
        'Billling Street',
        'Enter your street',
        'text'
      ),
      additionalCity: new InputFieldView(
        'Billling City',
        'Enter your city',
        'text'
      ),
      additionalPostalCode: new InputFieldView(
        'Billling Postal Code',
        'Enter your postal code',
        'text'
      ),
      additionalCountry: new SelectFieldView(
        'Billling Country',
        this.validCountries
      ),
    };

    this.fields.additionalStreet.getNode().style.display = 'none';
    this.fields.additionalCity.getNode().style.display = 'none';
    this.fields.additionalPostalCode.getNode().style.display = 'none';
    this.fields.additionalCountry.getNode().style.display = 'none';

    this.defaultAddressCheckbox = new ToggleCheckboxComponent(
      this.getNode(),
      'Billing and shipping addresses are the same',
      () => {}
    );
    this.passwordVisibilityCheckbox = new ToggleCheckboxComponent(
      this.fields.password.getNode(),
      'Show password',
      () => {
        const passwordInput = this.fields.password.getInputNode();
        passwordInput.type =
          passwordInput.type === 'password' ? 'text' : 'password';
      }
    );
    this.defaultAddressCheckbox.getCheckboxNode().checked = true;
    this.serverErrorView = new ServerErrorView();
    this.submitButton = new SubmitButtonView();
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

  public showAdditionalFields(): void {
    this.fields.additionalStreet.getNode().style.display = 'flex';
    this.fields.additionalCity.getNode().style.display = 'flex';
    this.fields.additionalPostalCode.getNode().style.display = 'flex';
    this.fields.additionalCountry.getNode().style.display = 'flex';
  }

  public hideAdditionalFields(): void {
    this.fields.additionalStreet.getNode().style.display = 'none';
    this.fields.additionalCity.getNode().style.display = 'none';
    this.fields.additionalPostalCode.getNode().style.display = 'none';
    this.fields.additionalCountry.getNode().style.display = 'none';
  }

  private render(): void {
    Object.values(this.fields).forEach((field) => {
      this.getNode().append(field.getNode());
    });

    this.getNode().append(this.defaultAddressCheckbox.getNode());
    this.getNode().append(this.serverErrorView.getNode());
    this.getNode().append(this.submitButton.getNode());
  }
}

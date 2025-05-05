import BaseComponent from '../../shared/base-component';
import { InputFieldView } from './input-field.view';
import { SelectFieldView } from './select-field.view';
import { SubmitButtonView } from './submit-button.view';

export default class RegistrationFormView extends BaseComponent<'form'> {
  private fields: Record<string, BaseComponent<'div'>> = {};
  private validCountries = ['Belarus', 'Russia', 'Ukraine', 'Poland'];

  constructor(_parentNode: HTMLElement) {
    super({
      parentNode: _parentNode,
      tag: 'form',
      className: ['registration-form'],
    });

    this.createFields();
    this.render();
  }

  public getFieldValue(fieldName: string): string {
    const fieldNode = this.fields[fieldName].getNode();
    if (
      fieldNode instanceof HTMLInputElement ||
      fieldNode instanceof HTMLSelectElement
    ) {
      return fieldNode.value || '';
    }
    return '';
  }

  private createFields(): void {
    this.fields.email = new InputFieldView(
      'Email',
      'Enter your email',
      'email'
    );
    this.fields.password = new InputFieldView(
      'Password',
      'Enter your password',
      'password'
    );
    this.fields.firstName = new InputFieldView(
      'First Name',
      'Enter your first name',
      'text'
    );
    this.fields.lastName = new InputFieldView(
      'Last Name',
      'Enter your last name',
      'text'
    );
    this.fields.dateOfBirth = new InputFieldView(
      'Date of Birth',
      'YYYY-MM-DD',
      'date'
    );
    this.fields.street = new InputFieldView(
      'Street',
      'Enter your street',
      'text'
    );
    this.fields.city = new InputFieldView('City', 'Enter your city', 'text');
    this.fields.postalCode = new InputFieldView(
      'Postal Code',
      'Enter your postal code',
      'text'
    );
    this.fields.country = new SelectFieldView('Country', this.validCountries);
  }

  private render(): void {
    Object.values(this.fields).forEach((field) => {
      this.getNode().append(field.getNode());
    });

    const submitButton = new SubmitButtonView('Register');
    this.getNode().append(submitButton.getNode());
  }
}

import AddAddressBtnComponent from '../../../../components/user-profile-page/edit-profile-modal/addresses-section/add-address-btn.component';
import SubmitEditedAddressBtnComponent from '../../../../components/user-profile-page/edit-profile-modal/addresses-section/submit-edited-address-btn.component';
import BaseComponent from '../../../../shared/base-component';
import { InputFieldView } from '../../../../shared/input-field.view';
import { validateAddress } from '../../../../shared/validation-functions';
import { SelectFieldView } from '../../../registration-page/select-field.view';

export default class AddEditAddressView extends BaseComponent<'form'> {
  public modalContainer = new BaseComponent<'div'>({
    tag: 'div',
    className: ['add-edit-modal'],
  });
  public fields: {
    street: InputFieldView;
    city: InputFieldView;
    postalCode: InputFieldView;
    country: SelectFieldView;
  };
  private addressId: string;
  private validCountries = ['BY', 'RU', 'UA', 'PL'];
  private closeBtn: BaseComponent<'button'>;
  private addBtn: AddAddressBtnComponent;
  private submitBtn: SubmitEditedAddressBtnComponent | undefined;
  private addressCountry: string;
  private addressCity: string;
  private addressStreet: string;
  private addressPostalCode: string;

  constructor(
    mode: 'add' | 'edit',
    addressCountry?: string,
    addressCity?: string,
    addressStreet?: string,
    addressPostalCode?: string,
    addressId?: string
  ) {
    super({
      tag: 'form',
      className: ['add-edit-address-field'],
    });
    this.modalContainer.getNode().append(this.getNode());

    this.addressId = addressId || '';
    this.addressCountry = addressCountry || '';
    this.addressCity = addressCity || '';
    this.addressStreet = addressStreet || '';
    this.addressPostalCode = addressPostalCode || '';

    this.fields = {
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
    };
    this.addBtn = new AddAddressBtnComponent(this);
    this.render();

    this.closeBtn = new BaseComponent({
      parentNode: this.getNode(),
      tag: 'button',
      className: ['close-modal-btn', 'btn'],
      content: 'Close',
    });
    this.closeBtn.getNode().addEventListener('click', (event) => {
      event.preventDefault();
      this.modalContainer.destroy();
    });

    this.show();
    if (mode === 'edit') {
      this.editMode();
    }

    if (mode === 'add') {
      const validate = validateAddress(
        this.fields.city,
        this.fields.street,
        this.fields.postalCode,
        this.fields.country,
        this.addBtn.btn.getNode()
      );

      this.fields.city.getInputNode().addEventListener('input', () => {
        validate();
      });
      this.fields.street.getInputNode().addEventListener('input', () => {
        validate();
      });
      this.fields.postalCode.getInputNode().addEventListener('input', () => {
        validate();
      });
      this.fields.country.getSelectNode().addEventListener('input', () => {
        validate();
      });
      validate();
    }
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

  public show(): void {
    document.body.append(this.modalContainer.getNode());
  }

  private render(): void {
    Object.values(this.fields).forEach((field) => {
      this.getNode().append(field.getNode());
    });
    this.getNode().append(this.addBtn.btn.getNode());
  }

  private editMode(): void {
    this.addBtn.btn.destroy();
    this.submitBtn = new SubmitEditedAddressBtnComponent(
      this.fields,
      this.addressId,
      this
    );
    this.getNode().append(this.submitBtn.btn.getNode());
    this.fields.city.getInputNode().value = this.addressCity;
    this.fields.street.getInputNode().value = this.addressStreet;
    this.fields.postalCode.getInputNode().value = this.addressPostalCode;
    this.fields.country.getSelectNode().value = this.addressCountry;
    const validate = validateAddress(
      this.fields.city,
      this.fields.street,
      this.fields.postalCode,
      this.fields.country,
      this.submitBtn.btn.getNode()
    );

    this.fields.city.getInputNode().addEventListener('input', () => {
      validate();
    });
    this.fields.street.getInputNode().addEventListener('input', () => {
      validate();
    });
    this.fields.postalCode.getInputNode().addEventListener('input', () => {
      validate();
    });
    this.fields.country.getSelectNode().addEventListener('input', () => {
      validate();
    });
  }
}

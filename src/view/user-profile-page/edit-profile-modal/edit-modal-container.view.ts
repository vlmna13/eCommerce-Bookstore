import ChangePasswordComponent from '../../../components/user-profile-page/edit-profile-modal/change-password.component';
import CloseModalBtnComponent from '../../../components/user-profile-page/edit-profile-modal/close-modal-btn.component';
import EditAddressesBtnComponent from '../../../components/user-profile-page/edit-profile-modal/edit-addresses-btn.component';
import EditFieldComponent from '../../../components/user-profile-page/edit-profile-modal/edit-field.component';
import BaseComponent from '../../../shared/base-component';
import { VALIDATION_REGISTRATION_PAGE } from '../../../shared/enum';
import {
  validateDateOfBirth,
  validateEmailStrict,
  validateName,
} from '../../../shared/validation-functions';
import ChangeAddressesView from './change-addresses.view';
import EditPasswordBtnView from './edit-password-btn.view';
import ReturnBtnView from './return-btn.view';

export default class EditModalContainerView extends BaseComponent<'div'> {
  public editModal: BaseComponent<'div'>;
  public firstNameField: EditFieldComponent;
  public lastNameField: EditFieldComponent;
  public emailField: EditFieldComponent;
  public birthdayField: EditFieldComponent;
  public changePasswordComponent: ChangePasswordComponent;
  public returnBtn: ReturnBtnView;
  private editPasswordBtn: EditPasswordBtnView;
  private editAddressesBtn: EditAddressesBtnComponent;
  private changeAddressesSection: ChangeAddressesView;

  constructor() {
    super({
      tag: 'div',
      className: ['edit-modal-container'],
    });

    this.changePasswordComponent = new ChangePasswordComponent(this);

    this.editModal = new BaseComponent({
      parentNode: this.getNode(),
      tag: 'div',
      className: ['edit-modal'],
    });

    this.firstNameField = new EditFieldComponent(
      'First Name:',
      '',
      'text',
      'setFirstName',
      validateName,
      VALIDATION_REGISTRATION_PAGE.NAME
    );
    this.lastNameField = new EditFieldComponent(
      'Last Name:',
      '',
      'text',
      'setLastName',
      validateName,
      VALIDATION_REGISTRATION_PAGE.NAME
    );
    this.birthdayField = new EditFieldComponent(
      'Date of Birth',
      '',
      'date',
      'setDateOfBirth',
      validateDateOfBirth,
      VALIDATION_REGISTRATION_PAGE.BIRTH_DATE
    );
    this.emailField = new EditFieldComponent(
      'Email:',
      '',
      'email',
      'changeEmail',
      validateEmailStrict,
      VALIDATION_REGISTRATION_PAGE.EMAIL
    );
    this.returnBtn = new ReturnBtnView(this);
    this.editPasswordBtn = new EditPasswordBtnView(() =>
      this.openPasswordSection()
    );
    this.changeAddressesSection = new ChangeAddressesView();
    this.editAddressesBtn = new EditAddressesBtnComponent(() =>
      this.openAddressesSection()
    );

    this.render();

    globalThis.addEventListener('hashchange', () => {
      if (globalThis.location.hash.slice(1) === '/user') {
        this.renderFirstName();
        this.renderLastName();
        this.renderDateOfBirth();
        this.renderEmail();
      }
    });
  }

  public show(): void {
    document.body.append(this.getNode());
  }

  public renderFirstName(): void {
    this.firstNameField.editField.updateInputValue('firstName');
  }

  public renderLastName(): void {
    this.lastNameField.editField.updateInputValue('lastName');
  }

  public renderEmail(): void {
    this.emailField.editField.updateInputValue('email');
  }

  public renderDateOfBirth(): void {
    this.birthdayField.editField.updateInputValue('birthday');
  }

  public render(): void {
    this.editModal.getNode().append(this.firstNameField.editField.getNode());
    this.editModal.getNode().append(this.lastNameField.editField.getNode());
    this.editModal.getNode().append(this.birthdayField.editField.getNode());
    this.editModal.getNode().append(this.emailField.editField.getNode());
    this.editModal.getNode().append(this.editPasswordBtn.getNode());
    this.editModal.getNode().append(this.editAddressesBtn.btn.getNode());
    this.editModal
      .getNode()
      .append(new CloseModalBtnComponent(this).btn.getNode());
  }

  private openPasswordSection(): void {
    this.editModal.getNode().textContent = '';
    this.changePasswordComponent.section.render(this.editModal.getNode());
    this.editModal.getNode().append(this.returnBtn.getNode());
  }

  private openAddressesSection(): void {
    this.editModal.getNode().textContent = '';
    this.changeAddressesSection.render(this.editModal.getNode());
    this.editModal.getNode().append(this.returnBtn.getNode());
  }
}

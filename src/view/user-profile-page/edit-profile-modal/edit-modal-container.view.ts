import CloseModalBtnComponent from '../../../components/user-profile-page/edit-profile-modal/close-modal-btn.component';
import EditFieldComponent from '../../../components/user-profile-page/edit-profile-modal/edit-field.component';
import BaseComponent from '../../../shared/base-component';

export default class EditModalContainerView extends BaseComponent<'div'> {
  public editModal: BaseComponent<'div'>;
  public firstNameField: EditFieldComponent;
  public lastNameField: EditFieldComponent;
  public emailField: EditFieldComponent;
  public birthdayField: EditFieldComponent;

  constructor() {
    super({
      tag: 'div',
      className: ['edit-modal-container'],
    });

    this.editModal = new BaseComponent({
      parentNode: this.getNode(),
      tag: 'div',
      className: ['edit-modal'],
    });

    this.firstNameField = new EditFieldComponent(
      'First Name:',
      '',
      'text',
      'setFirstName'
    );
    this.lastNameField = new EditFieldComponent(
      'Last Name:',
      '',
      'text',
      'setLastName'
    );
    this.birthdayField = new EditFieldComponent(
      'Date of Birth',
      '',
      'date',
      'setDateOfBirth'
    );
    this.emailField = new EditFieldComponent(
      'Email:',
      '',
      'email',
      'changeEmail'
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

  private render(): void {
    this.editModal.getNode().append(this.firstNameField.editField.getNode());
    this.editModal.getNode().append(this.lastNameField.editField.getNode());
    this.editModal.getNode().append(this.birthdayField.editField.getNode());
    this.editModal.getNode().append(this.emailField.editField.getNode());
    this.editModal
      .getNode()
      .append(new CloseModalBtnComponent(this).btn.getNode());
  }
}

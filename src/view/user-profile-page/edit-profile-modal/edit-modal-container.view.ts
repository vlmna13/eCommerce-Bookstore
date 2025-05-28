import CloseModalBtnComponent from '../../../components/user-profile-page/edit-profile-modal/close-modal-btn.component';
import BaseComponent from '../../../shared/base-component';
import EditFieldView from './edit-field.view';

export default class EditModalContainerView extends BaseComponent<'div'> {
  public editModal: BaseComponent<'div'>;
  public firstNameField: EditFieldView;
  public lastNameField: EditFieldView;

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

    this.firstNameField = new EditFieldView('First Name:', '', 'text');
    this.lastNameField = new EditFieldView('Last Name:', '', 'text');

    this.render();

    globalThis.addEventListener('hashchange', () => {
      if (globalThis.location.hash.slice(1) === '/user') {
        this.renderFirstName();
        this.renderLastName();
      }
    });
  }

  public show(): void {
    document.body.append(this.getNode());
  }

  public renderFirstName(): void {
    this.firstNameField.updateInputValue('firstName');
  }

  public renderLastName(): void {
    this.lastNameField.updateInputValue('lastName');
  }

  private render(): void {
    this.editModal.getNode().append(this.firstNameField.getNode());
    this.editModal.getNode().append(this.lastNameField.getNode());
    this.editModal
      .getNode()
      .append(new CloseModalBtnComponent(this).btn.getNode());
  }
}

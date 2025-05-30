import BaseComponent from '../../../shared/base-component';
import User from '../../../shared/commerce-tools/user';
import { InputFieldView } from '../../../shared/input-field.view';

export type INFO_TYPES = 'firstName' | 'lastName' | 'birthday' | 'email';

export default class EditFieldView extends InputFieldView {
  public editBtn: BaseComponent<'button'>;
  public saveBtn: BaseComponent<'button'>;
  public cancelBtn: BaseComponent<'button'>;

  constructor(label: string, placeholder: string, type: string) {
    super(label, placeholder, type);

    this.editBtn = new BaseComponent({
      parentNode: this.getNode(),
      tag: 'button',
      className: ['btn', 'edit-btn-modal'],
      content: 'Edit',
    });

    this.saveBtn = new BaseComponent({
      parentNode: this.getNode(),
      tag: 'button',
      className: ['btn', 'save-btn'],
      content: 'Save changes',
    });
    this.saveBtn.getNode().classList.add('hidden');

    this.cancelBtn = new BaseComponent({
      parentNode: this.getNode(),
      tag: 'button',
      className: ['btn', 'cancel-btn'],
      content: 'Cancel editing',
    });
    this.cancelBtn.getNode().classList.add('hidden');

    this.getInputNode().disabled = true;
  }

  public updateInputValue(relatedTo: INFO_TYPES): void {
    switch (relatedTo) {
      case 'firstName': {
        this.getInputNode().value = User.getInstance().firstName || '';
        break;
      }
      case 'lastName': {
        this.getInputNode().value = User.getInstance().lastName || '';
        break;
      }
      case 'birthday': {
        this.getInputNode().value = User.getInstance().birthday || '';
        break;
      }
      case 'email': {
        this.getInputNode().value = User.getInstance().email || '';
        break;
      }
      default: {
        console.log('Unexpected INFO_TYPE');
      }
    }
  }

  public toggleField(): void {
    this.toggleEditBtn();
    this.toggleSaveAndCancelBtns();
    this.toggleInputActivation();
  }

  public toggleEditBtn(): void {
    this.editBtn.getNode().classList.toggle('hidden');
  }

  public toggleSaveAndCancelBtns(): void {
    this.saveBtn.getNode().classList.toggle('hidden');
    this.cancelBtn.getNode().classList.toggle('hidden');
  }

  public toggleInputActivation(): void {
    this.getInputNode().disabled = !this.getInputNode().disabled;
  }
}

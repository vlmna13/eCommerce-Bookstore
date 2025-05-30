import EditFieldService, {
  type ACTIONS,
} from '../../../service/user-profile-page/edit-profile-modal/edit-field.service';
import EditFieldView from '../../../view/user-profile-page/edit-profile-modal/edit-field.view';

export default class EditFieldComponent {
  public editField: EditFieldView;

  constructor(
    label: string,
    placeholder: string,
    type: string,
    action: ACTIONS
  ) {
    this.editField = new EditFieldView(label, placeholder, type);
    new EditFieldService(this.editField, action);
  }
}

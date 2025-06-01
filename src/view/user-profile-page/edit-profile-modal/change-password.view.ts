import BaseComponent from '../../../shared/base-component';
import { InputFieldView } from '../../../shared/input-field.view';
import SubmitPasswordBtnView from './submit-password-btn.view';

const LABEL = 'Current password:';
const PLACEHOLDER = 'Enter your current password';

export default class ChangePasswordView extends InputFieldView {
  public newPasswordInput: InputFieldView;
  public repeatNewPasswordInput: InputFieldView;
  public editPasswordContainer: BaseComponent<'div'>;
  public submitBtn: SubmitPasswordBtnView;

  constructor() {
    super(LABEL, PLACEHOLDER, 'password');

    this.editPasswordContainer = new BaseComponent({
      tag: 'div',
      className: ['edit-password'],
    });

    this.newPasswordInput = new InputFieldView(
      'New password:',
      'Enter new password',
      'password'
    );

    this.repeatNewPasswordInput = new InputFieldView(
      'Repeat new password:',
      'Repeat new password',
      'password'
    );

    this.submitBtn = new SubmitPasswordBtnView();
  }

  public render(parent: HTMLElement): void {
    parent.append(this.getNode());
    parent.append(this.newPasswordInput.getNode());
    parent.append(this.repeatNewPasswordInput.getNode());
    parent.append(this.submitBtn.getNode());
  }
}

import {
  type ClientResponse,
  createApiBuilderFromCtpClient,
  type Customer,
} from '@commercetools/platform-sdk';
import { VALIDATION_REGISTRATION_PAGE } from '../../../shared/enum';
import type { InputFieldView } from '../../../shared/input-field.view';
import { validatePassword } from '../../../shared/validation-functions';
import type ChangePasswordView from '../../../view/user-profile-page/edit-profile-modal/change-password.view';
import type EditModalContainerView from '../../../view/user-profile-page/edit-profile-modal/edit-modal-container.view';
import type SubmitPasswordBtnView from '../../../view/user-profile-page/edit-profile-modal/submit-password-btn.view';
import { CommerceToolsClient } from '../../../shared/commerce-tools/client-builder';
import { TokenStoreManage } from '../../../shared/commerce-tools/token-store';
import User from '../../../shared/commerce-tools/user';
import ActionResponseMessageView from '../../../shared/action-response-modal/view/action-response-message.view';

const NO_MATCH_MESSAGE = 'Should repeat your new password';
const SUCCESSFUL_SUBMIT = 'Password changed!';

export default class ChangePasswordService {
  private isNewPassValid: boolean = false;
  private isRepeatPassValid: boolean = false;

  constructor(
    changePasswordView: ChangePasswordView,
    editModalContainer: EditModalContainerView
  ) {
    const newPassInput = changePasswordView.newPasswordInput;
    const repeatPassInput = changePasswordView.repeatNewPasswordInput;
    const submitBtn = changePasswordView.submitBtn;
    this.checkValidity(newPassInput, repeatPassInput, submitBtn);

    newPassInput.getInputNode().addEventListener('input', () => {
      this.checkValidity(newPassInput, repeatPassInput, submitBtn);
    });

    repeatPassInput.getInputNode().addEventListener('input', () => {
      this.checkValidity(newPassInput, repeatPassInput, submitBtn);
    });

    submitBtn.getNode().addEventListener('click', () => {
      submitNewPassword(newPassInput, changePasswordView.getInputNode())
        .then((response) => {
          User.getInstance().version = response.body.version;
          User.getInstance().password = newPassInput.getInputNode().value;
          new ActionResponseMessageView(SUCCESSFUL_SUBMIT).showPositive();
          editModalContainer.returnBtn.getNode().click();
        })
        .catch((error) => {
          new ActionResponseMessageView(`${error}`).showNegative();
          console.log(error);
        });
    });
  }

  private validateNewPassword(newPassInput: InputFieldView): void {
    if (validatePassword(newPassInput.getInputNode().value)) {
      newPassInput.setError(null);
      this.isNewPassValid = true;
    } else {
      this.isNewPassValid = false;
      newPassInput.setError(VALIDATION_REGISTRATION_PAGE.PASSWORD);
    }
  }

  private validateRepeatPassword(
    newPassInput: InputFieldView,
    repeatPassInput: InputFieldView
  ): void {
    if (
      newPassInput.getInputNode().value === repeatPassInput.getInputNode().value
    ) {
      repeatPassInput.setError(null);
      this.isRepeatPassValid = true;
    } else {
      repeatPassInput.setError(NO_MATCH_MESSAGE);
      this.isRepeatPassValid = false;
    }
  }

  private checkValidity(
    newPassInput: InputFieldView,
    repeatPassInput: InputFieldView,
    submitBtn: SubmitPasswordBtnView
  ): void {
    this.validateNewPassword(newPassInput);
    this.validateRepeatPassword(newPassInput, repeatPassInput);
    if (this.isNewPassValid && this.isRepeatPassValid) {
      submitBtn.getNode().disabled = false;
    } else {
      submitBtn.getNode().disabled = true;
    }
  }
}

function submitNewPassword(
  newPassInput: InputFieldView,
  currentPassInput: HTMLInputElement
): Promise<ClientResponse<Customer>> {
  const commerceToolsClient = CommerceToolsClient.getInstance();
  const client = commerceToolsClient.getClient();
  const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
    projectKey: 'bookworms',
  });

  TokenStoreManage.getInstance().removeTokenInfo();

  return apiRoot
    .customers()
    .password()
    .post({
      body: {
        id: User.getInstance().id || '',
        version: User.getInstance().version || 0,
        currentPassword: currentPassInput.value,
        newPassword: newPassInput.getInputNode().value,
      },
    })
    .execute();
}

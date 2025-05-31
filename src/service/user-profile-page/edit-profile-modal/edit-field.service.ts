import type EditFieldView from '../../../view/user-profile-page/edit-profile-modal/edit-field.view';
import User from '../../../shared/commerce-tools/user';
import { CommerceToolsClient } from '../../../shared/commerce-tools/client-builder';
import {
  type ClientResponse,
  createApiBuilderFromCtpClient,
  type Customer,
} from '@commercetools/platform-sdk';
import { TokenStoreManage } from '../../../shared/commerce-tools/token-store';
import UserProfileView from '../../../view/user-profile-page/user-profile.view';
import ActionResponseMessageView from '../../../shared/action-response-modal/view/action-response-message.view';
import type { VALIDATION_REGISTRATION_PAGE } from '../../../shared/enum';

export type ACTIONS =
  | 'setFirstName'
  | 'setLastName'
  | 'changeEmail'
  | 'setDateOfBirth';
type SET_NAME = Exclude<ACTIONS, 'changeEmail' | 'setDateOfBirth'>;

export enum UPDATE_PROPERTY {
  setFirstName = 'firstName',
  setLastName = 'lastName',
}

enum UPDATE_MESSAGE {
  name = 'Name was successfully updated!',
  email = 'Email was successfully updated!',
  birthday = 'Date of birth was successfully updated!',
}

export default class EditFieldService {
  private initialValue: string = '';
  private inputNode: HTMLInputElement;

  constructor(
    editField: EditFieldView,
    action: ACTIONS,
    validationFunction: (value: string) => boolean,
    errorMessage: VALIDATION_REGISTRATION_PAGE
  ) {
    this.inputNode = editField.getInputNode();

    this.inputNode.addEventListener('input', () => {
      if (validationFunction(this.inputNode.value) === false) {
        editField.saveBtn.getNode().disabled = true;
        editField.setError(errorMessage);
      } else {
        editField.saveBtn.getNode().disabled = false;
        editField.setError(null);
      }
    });

    editField.editBtn.getNode().addEventListener('click', () => {
      this.initialValue = editField.getInputNode().value;
      editField.toggleField();
    });

    editField.cancelBtn.getNode().addEventListener('click', () => {
      editField.getInputNode().value = this.initialValue;
      editField.toggleField();
      editField.saveBtn.getNode().disabled = false;
      editField.setError(null);
    });

    editField.saveBtn.getNode().addEventListener('click', () => {
      if (action === 'setFirstName' || action === 'setLastName') {
        this.updateCustomer(User.getInstance(), action)
          .then((result) => {
            User.getInstance().version = result.body.version;
            User.getInstance()[UPDATE_PROPERTY[action]] =
              result.body[UPDATE_PROPERTY[action]] || null;
            editField.toggleField();
            new ActionResponseMessageView(UPDATE_MESSAGE.name).showPositive();
            if (action === 'setFirstName') {
              UserProfileView.getPersonalInfoView().updateFirstName(
                User.getInstance().firstName || ''
              );
            }
            if (action === 'setLastName') {
              UserProfileView.getPersonalInfoView().updateLastName(
                User.getInstance().lastName || ''
              );
            }
          })
          .catch((error) => console.log('Failed to update name', error));
      } else if (action === 'changeEmail') {
        this.changeEmail()
          .then((result) => {
            new ActionResponseMessageView(UPDATE_MESSAGE.email).showPositive();
            User.getInstance().version = result.body.version;
            User.getInstance().email = this.inputNode.value;
            editField.toggleField();
          })
          .catch((error) => console.log('Failed to update email', error));
      } else {
        this.changeDateOfBirth()
          .then((result) => {
            new ActionResponseMessageView(
              UPDATE_MESSAGE.birthday
            ).showPositive();
            User.getInstance().version = result.body.version;
            User.getInstance().birthday = this.inputNode.value;
            UserProfileView.getPersonalInfoView().updateBirthDate(
              User.getInstance().birthday || ''
            );
            editField.toggleField();
          })
          .catch((error) =>
            console.log('Failed to update date of birth', error)
          );
      }
    });
  }

  public updateCustomer(
    customer: User,
    action: SET_NAME
  ): Promise<ClientResponse<Customer>> {
    const commerceToolsClient = CommerceToolsClient.getInstance();
    const client = commerceToolsClient.getClient();
    const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
      projectKey: 'bookworms',
    });

    TokenStoreManage.getInstance().removeTokenInfo();

    return apiRoot
      .customers()
      .withId({ ID: customer.id || '' })
      .post({
        body: {
          version: customer.version || 0,
          actions: [
            {
              action: action,
              [UPDATE_PROPERTY[action]]: this.inputNode.value,
            },
          ],
        },
      })
      .execute();
  }

  public changeEmail(): Promise<ClientResponse<Customer>> {
    const commerceToolsClient = CommerceToolsClient.getInstance();
    const client = commerceToolsClient.getClient();
    const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
      projectKey: 'bookworms',
    });

    TokenStoreManage.getInstance().removeTokenInfo();

    return apiRoot
      .customers()
      .withId({ ID: User.getInstance().id || '' })
      .post({
        body: {
          version: User.getInstance().version || 0,
          actions: [
            {
              action: 'changeEmail',
              email: this.inputNode.value,
            },
          ],
        },
      })
      .execute();
  }

  public changeDateOfBirth(): Promise<ClientResponse<Customer>> {
    const commerceToolsClient = CommerceToolsClient.getInstance();
    const client = commerceToolsClient.getClient();
    const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
      projectKey: 'bookworms',
    });

    TokenStoreManage.getInstance().removeTokenInfo();

    return apiRoot
      .customers()
      .withId({ ID: User.getInstance().id || '' })
      .post({
        body: {
          version: User.getInstance().version || 0,
          actions: [
            {
              action: 'setDateOfBirth',
              dateOfBirth: this.inputNode.value,
            },
          ],
        },
      })
      .execute();
  }
}

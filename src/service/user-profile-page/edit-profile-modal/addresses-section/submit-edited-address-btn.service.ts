import {
  type ClientResponse,
  createApiBuilderFromCtpClient,
  type Customer,
} from '@commercetools/platform-sdk';
import { CommerceToolsClient } from '../../../../shared/commerce-tools/client-builder';
import type SubmitEditedAddressBtnView from '../../../../view/user-profile-page/edit-profile-modal/addresses-section/submit-edited-address-btn.view';
import { TokenStoreManage } from '../../../../shared/commerce-tools/token-store';
import User from '../../../../shared/commerce-tools/user';
import UserProfileView from '../../../../view/user-profile-page/user-profile.view';
import ActionResponseMessageView from '../../../../shared/action-response-modal/view/action-response-message.view';
import type { InputFieldView } from '../../../../shared/input-field.view';
import type { SelectFieldView } from '../../../../view/registration-page/select-field.view';
import type AddEditAddressView from '../../../../view/user-profile-page/edit-profile-modal/addresses-section/add-edit-address.view';
import AddressesListView from '../../../../view/user-profile-page/edit-profile-modal/addresses-section/addresses-list.view';

const SUCCESS_MESSAGE = 'Edited address';

export default class SubmitEditedAddressBtnService {
  constructor(
    btn: SubmitEditedAddressBtnView,
    addressFields: {
      street: InputFieldView;
      city: InputFieldView;
      postalCode: InputFieldView;
      country: SelectFieldView;
    },
    addressId: string,
    addressField: AddEditAddressView
  ) {
    btn.getNode().addEventListener('click', (event) => {
      event.preventDefault();
      editAddress(addressFields, addressId)
        .then((result) => {
          User.getInstance().version = result.body.version;
          User.getInstance().updateAddresses(result.body.addresses);
          UserProfileView.getInstance().updateUserPage(result.body);
          new ActionResponseMessageView(SUCCESS_MESSAGE).showPositive();
          addressField.modalContainer.destroy();
          AddressesListView.showAddresses();
        })
        .catch((error) =>
          new ActionResponseMessageView(`${error}`).showNegative()
        );
    });
  }
}

function editAddress(
  addressFields: {
    street: InputFieldView;
    city: InputFieldView;
    postalCode: InputFieldView;
    country: SelectFieldView;
  },
  addressId: string
): Promise<ClientResponse<Customer>> {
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
            action: 'changeAddress',
            addressId: addressId,
            address: {
              country: addressFields.country.getSelectNode().value,
              city: addressFields.city.getInputNode().value,
              streetName: addressFields.street.getInputNode().value,
              postalCode: addressFields.postalCode.getInputNode().value,
            },
          },
        ],
      },
    })
    .execute();
}

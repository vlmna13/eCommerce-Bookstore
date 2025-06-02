import {
  type ClientResponse,
  createApiBuilderFromCtpClient,
  type Customer,
} from '@commercetools/platform-sdk';
import { CommerceToolsClient } from '../../../../shared/commerce-tools/client-builder';
import type AddAddressBtnView from '../../../../view/user-profile-page/edit-profile-modal/addresses-section/add-address-btn.view';
import type AddEditAddressView from '../../../../view/user-profile-page/edit-profile-modal/addresses-section/add-edit-address.view';
import { TokenStoreManage } from '../../../../shared/commerce-tools/token-store';
import User from '../../../../shared/commerce-tools/user';
import UserProfileView from '../../../../view/user-profile-page/user-profile.view';
import ActionResponseMessageView from '../../../../shared/action-response-modal/view/action-response-message.view';
import AddressesListView from '../../../../view/user-profile-page/edit-profile-modal/addresses-section/addresses-list.view';

const SUCCESS_MESSAGE = 'Added new address';

export default class AddAddressBtnService {
  constructor(btn: AddAddressBtnView, addressField: AddEditAddressView) {
    btn.getNode().addEventListener('click', (event) => {
      event.preventDefault();
      addAddress(
        addressField.fields.country.getSelectNode().value,
        addressField.fields.city.getInputNode().value,
        addressField.fields.street.getInputNode().value,
        addressField.fields.postalCode.getInputNode().value
      )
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

function addAddress(
  country: string,
  city: string,
  street: string,
  postalCode: string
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
            action: 'addAddress',
            address: {
              country: country,
              city: city,
              streetName: street,
              postalCode: postalCode,
            },
          },
        ],
      },
    })
    .execute();
}

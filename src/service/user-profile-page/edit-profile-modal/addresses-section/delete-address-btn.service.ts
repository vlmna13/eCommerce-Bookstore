import {
  type ClientResponse,
  createApiBuilderFromCtpClient,
  type Customer,
} from '@commercetools/platform-sdk';
import type DeleteAddressBtnView from '../../../../view/user-profile-page/edit-profile-modal/addresses-section/delete-address-btn.view';
import { CommerceToolsClient } from '../../../../shared/commerce-tools/client-builder';
import { TokenStoreManage } from '../../../../shared/commerce-tools/token-store';
import User from '../../../../shared/commerce-tools/user';
import UserProfileView from '../../../../view/user-profile-page/user-profile.view';
import ActionResponseMessageView from '../../../../shared/action-response-modal/view/action-response-message.view';
import AddressesListView from '../../../../view/user-profile-page/edit-profile-modal/addresses-section/addresses-list.view';

const SUCCESS_MESSAGE = 'Successfully deleted address';

export default class DeleteAddressBtnService {
  constructor(btn: DeleteAddressBtnView, addressId: string) {
    btn.getNode().addEventListener('click', () => {
      deleteAddress(addressId)
        .then((result) => {
          User.getInstance().version = result.body.version;
          User.getInstance().updateAddresses(result.body.addresses);
          new ActionResponseMessageView(SUCCESS_MESSAGE).showPositive();
          UserProfileView.getInstance().updateUserPage(result.body);
          AddressesListView.showAddresses();
        })
        .catch((error) =>
          new ActionResponseMessageView(`${error}`).showNegative()
        );
    });
  }
}

function deleteAddress(addressId: string): Promise<ClientResponse<Customer>> {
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
            action: 'removeAddress',
            addressId: addressId,
          },
        ],
      },
    })
    .execute();
}

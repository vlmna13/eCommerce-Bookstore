import {
  type ClientResponse,
  createApiBuilderFromCtpClient,
  type Customer,
} from '@commercetools/platform-sdk';
import { CommerceToolsClient } from '../../../../shared/commerce-tools/client-builder';
import type SetDefaultShippingBtnView from '../../../../view/user-profile-page/edit-profile-modal/addresses-section/set-default-shipping-btn.view';
import { TokenStoreManage } from '../../../../shared/commerce-tools/token-store';
import User from '../../../../shared/commerce-tools/user';
import ActionResponseMessageView from '../../../../shared/action-response-modal/view/action-response-message.view';
import UserProfileView from '../../../../view/user-profile-page/user-profile.view';

const SUCCESS_MESSAGE = 'Default Shipping Address Updated!';

export default class SetDefaultShippingBtnService {
  constructor(btn: SetDefaultShippingBtnView, addressId: string) {
    btn.getNode().addEventListener('click', () => {
      setDefaultShipping(addressId)
        .then((result) => {
          User.getInstance().version = result.body.version;
          User.getInstance().updateAddresses(result.body.addresses);
          new ActionResponseMessageView(SUCCESS_MESSAGE).showPositive();
          UserProfileView.getInstance().updateUserPage(result.body);
        })
        .catch((error) =>
          new ActionResponseMessageView(`${error}`).showNegative()
        );
    });
  }
}

function setDefaultShipping(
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
            action: 'setDefaultShippingAddress',
            addressId: addressId,
          },
        ],
      },
    })
    .execute();
}

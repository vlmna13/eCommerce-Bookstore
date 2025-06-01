// import {
//   type ClientResponse,
//   createApiBuilderFromCtpClient,
//   type Customer,
// } from '@commercetools/platform-sdk';
// import { CommerceToolsClient } from '../../../shared/commerce-tools/client-builder';
import type EditAddressesBtnView from '../../../view/user-profile-page/edit-profile-modal/edit-addresses-btn.view';
// import { TokenStoreManage } from '../../../shared/commerce-tools/token-store';
import User from '../../../shared/commerce-tools/user';

export default class EditAddressesBtnService {
  constructor(btn: EditAddressesBtnView) {
    btn.getNode().addEventListener('click', () => {
      console.log('Addresses array', User.getInstance().addresses);
    });
  }
}

// function getCustomer(): Promise<ClientResponse<Customer>> {
//   const commerceToolsClient = CommerceToolsClient.getInstance();
//   const client = commerceToolsClient.getClient();
//   const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
//     projectKey: 'bookworms',
//   });

//   TokenStoreManage.getInstance().removeTokenInfo();

//   return apiRoot
//     .customers()
//     .withId({ ID: User.getInstance().id || '' })
//     .get()
//     .execute();
// }

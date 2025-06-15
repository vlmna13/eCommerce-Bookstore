import { CommerceToolsClient } from '../../../shared/commerce-tools/client-builder';

describe('CommerceToolsClient', () => {
  it('createAnonymousClient() should create client and getInstance() to return it', () => {
    CommerceToolsClient.getInstance().createAnonymousClient();
    const client = CommerceToolsClient.getInstance().getClient();
    expect(client).toBeDefined();
  });

  it('isUserLoggedIn() should return boolean', () => {
    expect(CommerceToolsClient.getInstance().isUserLoggedIn()).toBeFalsy();
  });

  it('createAuthorizedClient() should create authorized client', () => {
    CommerceToolsClient.getInstance().createAuthorizedClient(
      'mock@mock.com',
      'Somepass1'
    );
    const client = CommerceToolsClient.getInstance().getClient();

    expect(client).toBeDefined();
    expect(CommerceToolsClient.getInstance().isUserLoggedIn()).toBeTruthy();
  });
});

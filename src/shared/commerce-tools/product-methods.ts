import { createApiBuilderFromCtpClient } from '@commercetools/platform-sdk';
import type { ProductProjection } from '@commercetools/platform-sdk';
import { CommerceToolsClient } from './client-builder';

export const fetchProductById = async (
  productID: string
): Promise<ProductProjection | undefined> => {
  try {
    const commerceToolsClient = CommerceToolsClient.getInstance();
    const client = commerceToolsClient.getClient();
    console.log(client);

    const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
      projectKey: 'bookworms',
    });
    const response = await apiRoot
      .productProjections()
      .withId({ ID: productID })
      .get()
      .execute();
    return response.body;
  } catch (error) {
    console.error('Error fetching product:', error);
  }
};

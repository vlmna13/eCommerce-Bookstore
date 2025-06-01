import { createApiBuilderFromCtpClient } from '@commercetools/platform-sdk';
import type { ProductProjection } from '@commercetools/platform-sdk';
import { CommerceToolsClient } from './client-builder';

export const fetchProductByKey = async (
  productKey: string
): Promise<ProductProjection | undefined> => {
  try {
    const commerceToolsClient = CommerceToolsClient.getInstance();
    const client = commerceToolsClient.getClient();
    const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
      projectKey: 'bookworms',
    });
    const response = await apiRoot
      .productProjections()
      .withKey({ key: productKey })
      //.withId({ ID: productID })
      .get()
      .execute();
    return response.body;
  } catch (error) {
    console.error('Error fetching product:', error);
    return undefined;
  }
};

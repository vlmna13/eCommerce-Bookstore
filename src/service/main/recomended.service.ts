import { createApiBuilderFromCtpClient } from '@commercetools/platform-sdk';
import type { ProductProjection } from '@commercetools/platform-sdk';
import { CommerceToolsClient } from '../../shared/commerce-tools/client-builder';

export default class RecommendedService {
  public static async getRecommendedBooks(
    limit = 10
  ): Promise<ProductProjection[]> {
    const commerceToolsClient = CommerceToolsClient.getInstance();
    const client = commerceToolsClient.getClient();

    const response = await createApiBuilderFromCtpClient(client)
      .withProjectKey({ projectKey: 'bookworms' })
      .productProjections()
      .get({
        queryArgs: {
          where: 'masterVariant(attributes(name="recomended"))',
          limit,
        },
      })
      .execute();
    console.log('Recommended books response:', response.body.results);
    return response.body.results;
  }
}

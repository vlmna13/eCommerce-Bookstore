import { createApiBuilderFromCtpClient } from '@commercetools/platform-sdk';
import type { ProductProjection } from '@commercetools/platform-sdk';
import { CommerceToolsClient } from '../../shared/commerce-tools/client-builder';

export type CatalogFilterState = {
  categoryId?: string;
  authors?: string[];
  onlyDiscounted?: boolean;
};

export default class CatalogFilterService {
  public static async getFilteredProducts(
    filter: CatalogFilterState
  ): Promise<ProductProjection[]> {
    const filters: string[] = [];

    if (filter.categoryId) {
      filters.push(`categories(id="${filter.categoryId}")`);
    }
    if (filter.authors && filter.authors.length > 0) {
      const authorList = filter.authors.map((a) => `"${a}"`).join(', ');
      filters.push(
        `masterVariant(attributes(name="author" and value in (${authorList})))`
      );
    }
    if (filter.onlyDiscounted) {
      filters.push(`masterVariant(prices(discounted is defined))`);
    }

    const commerceToolsClient = CommerceToolsClient.getInstance();
    const client = commerceToolsClient.getClient();

    const response = await createApiBuilderFromCtpClient(client)
      .withProjectKey({ projectKey: 'bookworms' })
      .productProjections()
      .get({
        queryArgs: {
          where: filters,
          limit: 100,
        },
      })
      .execute();

    return response.body.results ?? [];
  }
}

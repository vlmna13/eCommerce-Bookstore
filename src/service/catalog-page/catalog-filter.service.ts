import { createApiBuilderFromCtpClient } from '@commercetools/platform-sdk';
import type { ProductProjection } from '@commercetools/platform-sdk';
import { CommerceToolsClient } from '../../shared/commerce-tools/client-builder';

export type CatalogFilterState = {
  categoryId?: string;
  authors?: string[];
  onlyDiscounted?: boolean;
  titleSortDirection?: 'asc' | 'desc' | null;
  priceSortDirection?: 'asc' | 'desc' | null;
};

export default class CatalogFilterService {
  public static async getFilteredProducts(
    filter: CatalogFilterState
  ): Promise<ProductProjection[]> {
    const filters: string[] = [];
    const sort: string[] = [];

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

    if (filter.titleSortDirection) {
      sort.push(`name.en-US ${filter.titleSortDirection}`);
    }

    const commerceToolsClient = CommerceToolsClient.getInstance();
    const client = commerceToolsClient.getClient();

    const response = await createApiBuilderFromCtpClient(client)
      .withProjectKey({ projectKey: 'bookworms' })
      .productProjections()
      .get({
        queryArgs: {
          where: filters,
          sort: sort,
          limit: 100,
        },
      })
      .execute();

    let products = response.body.results;

    if (filter.priceSortDirection) {
      products = [...products].sort((a, b) => {
        const priceA = a.masterVariant.prices?.[0]?.value.centAmount ?? 0;
        const priceB = b.masterVariant.prices?.[0]?.value.centAmount ?? 0;
        return filter.priceSortDirection === 'asc'
          ? priceA - priceB
          : priceB - priceA;
      });
    }

    return products;
  }
}

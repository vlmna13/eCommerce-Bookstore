import { createApiBuilderFromCtpClient } from '@commercetools/platform-sdk';
import type { ProductProjection } from '@commercetools/platform-sdk';
import { CommerceToolsClient } from '../../shared/commerce-tools/client-builder';

export type CatalogFilterState = {
  categoryId?: string;
  authors?: string[];
  onlyDiscounted?: boolean;
  titleSortDirection?: 'asc' | 'desc' | null;
  priceSortDirection?: 'asc' | 'desc' | null;
  searchTerm?: string;
};

export default class CatalogFilterService {
  public static async getFilteredProducts(
    filter: CatalogFilterState
  ): Promise<ProductProjection[]> {
    const filters: string[] = [];
    const sort: string[] = [];

    try {
      if (filter.categoryId) {
        filters.push(`categories.id:"${filter.categoryId}"`);
      }

      if (filter.authors && filter.authors.length > 0) {
        if (filter.authors.length === 1) {
          filters.push(`variants.attributes.author:"${filter.authors[0]}"`);
        } else {
          filters.push(
            `variants.attributes.author:"${filter.authors.join('","')}"`
          );
        }
      }

      if (filter.onlyDiscounted) {
        filters.push('variants.prices.discounted.exists:true');
      }
      if (filter.titleSortDirection) {
        sort.push(`name.en-US ${filter.titleSortDirection}`);
      }

      const queryArguments: {
        [key: string]: string | number | boolean | string[];
      } = {
        filter: filters,
        sort,
        limit: 100,
      };

      const searchTerm = (filter.searchTerm ?? '').trim();
      if (searchTerm.length >= 3) {
        queryArguments['text.en-US'] = `*${searchTerm}*`;
        queryArguments['fuzzy'] = true;
        queryArguments['fuzzyLevel'] = 2;
      }

      const commerceToolsClient = CommerceToolsClient.getInstance();
      const client = commerceToolsClient.getClient();

      const response = await createApiBuilderFromCtpClient(client)
        .withProjectKey({ projectKey: 'bookworms' })
        .productProjections()
        .search()
        .get({ queryArgs: queryArguments })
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
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('CatalogFilterService error:', error.message);
      } else {
        console.error('CatalogFilterService unknown error:', error);
      }
      return [];
    }
  }
}

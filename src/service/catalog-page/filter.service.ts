import { createApiBuilderFromCtpClient } from '@commercetools/platform-sdk';
import type { ProductProjection } from '@commercetools/platform-sdk';
import { CommerceToolsClient } from '../../shared/commerce-tools/client-builder';
import PriceFilterService from './price-filter.service';
import AuthorFilterService from './author-filter.service';
import DiscountFilterService from './discount-filter.service';
import CategoryFilterService from './category-filter.service';
import SortFilterService from './sort-filter.service';
import PriceSortService from './price-sort.service';

export type CatalogFilterState = {
  categoryId?: string;
  authors?: string[];
  onlyDiscounted?: boolean;
  titleSortDirection?: 'asc' | 'desc' | null;
  priceSortDirection?: 'asc' | 'desc' | null;
  searchTerm?: string;
  minPrice?: number;
  maxPrice?: number;
};

export default class CatalogFilterService {
  public static async getFilteredProducts(
    filter: CatalogFilterState
  ): Promise<ProductProjection[]> {
    const filters: string[] = [];
    const sort = SortFilterService.buildSort(filter);
    [
      CategoryFilterService.buildFilter(filter),
      PriceFilterService.buildFilter(filter),
      AuthorFilterService.buildFilter(filter),
    ].forEach((f) => {
      if (f) filters.push(f);
    });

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
    products = DiscountFilterService.filterDiscounted(
      products,
      filter.onlyDiscounted
    );
    products = PriceSortService.sortByPrice(
      products,
      filter.priceSortDirection
    );

    return products;
  }
}

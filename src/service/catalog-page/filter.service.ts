import type { ProductProjection } from '@commercetools/platform-sdk';
import CategoryFilterService from './category-filter.service';
import PriceFilterService from './price-filter.service';
import DiscountFilterService from './discount-filter.service';
import { CommerceToolsClient } from '../../shared/commerce-tools/client-builder';
import { createApiBuilderFromCtpClient } from '@commercetools/platform-sdk';
import { CTP_PROJECT_KEY } from '../../shared/commerce-tools/api';

export type CatalogFilterState = {
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  onlyDiscounted?: boolean;
  searchTerm?: string;
  authors?: string[];
  titleSortDirection?: 'asc' | 'desc' | null;
  priceSortDirection?: 'asc' | 'desc' | null;
};

const CatalogFilterService = {
  async getFilteredProducts(
    filterState: CatalogFilterState
  ): Promise<ProductProjection[]> {
    const client = CommerceToolsClient.getInstance().getClient();
    const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
      projectKey: CTP_PROJECT_KEY,
    });

    const filters: string[] = [];
    [
      CategoryFilterService.buildFilter(filterState),
      PriceFilterService.buildFilter(filterState),
      DiscountFilterService.buildFilter(filterState),
    ].forEach((f) => {
      if (f) filters.push(f);
    });

    const queryArguments: Record<string, string | number | boolean | string[]> =
      {
        filter: filters,
        limit: 500,
      };
    if (filterState.searchTerm) {
      queryArguments['text.en-US'] = filterState.searchTerm;
    }

    const response = await apiRoot
      .productProjections()
      .search()
      .get({ queryArgs: queryArguments })
      .execute();
    return response.body.results;
  },
};

export default CatalogFilterService;

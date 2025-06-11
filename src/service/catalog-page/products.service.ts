import type { ProductProjection } from '@commercetools/platform-sdk';
import type { CatalogFilterState } from './filter.service';
import CategoryFilterService from './category-filter.service';
import PriceFilterService from './price-filter.service';
import AuthorFilterService from './author-filter.service';
import DiscountFilterService from './discount-filter.service';
import { CommerceToolsClient } from '../../shared/commerce-tools/client-builder';
import { createApiBuilderFromCtpClient } from '@commercetools/platform-sdk';
import { CTP_PROJECT_KEY } from '../../shared/commerce-tools/api';
type QueryArguments = {
  limit: number;
  offset: number;
  filter: string[];
  'text.en-US'?: string;
  sort?: string;
};

const ProductsService = {
  async getProductsPage(
    page: number,
    perPage: number,
    filterState: CatalogFilterState
  ): Promise<{ products: ProductProjection[]; total: number }> {
    const client = CommerceToolsClient.getInstance().getClient();
    const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
      projectKey: CTP_PROJECT_KEY,
    });

    const filters: string[] = [];
    [
      CategoryFilterService.buildFilter(filterState),
      PriceFilterService.buildFilter(filterState),
      AuthorFilterService.buildFilter(filterState),
      DiscountFilterService.buildFilter(filterState),
    ].forEach((f) => {
      if (f) filters.push(f);
    });

    const queryArguments: QueryArguments = {
      limit: perPage,
      offset: (page - 1) * perPage,
      filter: filters,
    };
    if (filterState.searchTerm) {
      queryArguments['text.en-US'] = filterState.searchTerm;
    }

    if (filterState.titleSortDirection) {
      queryArguments.sort = `name.en-US ${filterState.titleSortDirection}`;
    } else if (filterState.priceSortDirection) {
      queryArguments.sort = `price ${filterState.priceSortDirection}`;
    }

    const response = await apiRoot
      .productProjections()
      .search()
      .get({ queryArgs: queryArguments })
      .execute();
    return {
      products: response.body.results,
      total: response.body.total ?? 0,
    };
  },
};

export default ProductsService;

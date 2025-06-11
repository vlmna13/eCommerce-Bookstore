export type DiscountFilterState = {
  onlyDiscounted?: boolean;
};

export default class DiscountFilterService {
  public static buildFilter(filterState: {
    onlyDiscounted?: boolean;
  }): string | null {
    if (filterState.onlyDiscounted) {
      return 'variants.prices.discounted.discount.id:"406577e2-de55-4d6a-b91d-ccf02f7ecdf5"';
    }
    return null;
  }
}

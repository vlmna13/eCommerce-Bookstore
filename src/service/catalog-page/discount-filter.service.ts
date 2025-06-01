import type { ProductProjection } from '@commercetools/platform-sdk';

export type DiscountFilterState = {
  onlyDiscounted?: boolean;
};

export default class DiscountFilterService {
  public static filterDiscounted(
    products: ProductProjection[],
    onlyDiscounted?: boolean
  ): ProductProjection[] {
    if (!onlyDiscounted) return products;
    return products.filter((product) =>
      product.masterVariant.prices?.some((price) => price.discounted)
    );
  }
}

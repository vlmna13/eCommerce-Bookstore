import type { ProductProjection } from '@commercetools/platform-sdk';

export default class PriceSortService {
  public static sortByPrice(
    products: ProductProjection[],
    direction: 'asc' | 'desc' | null | undefined
  ): ProductProjection[] {
    if (!direction) return products;
    return [...products].sort((a, b) => {
      const priceA = a.masterVariant.prices?.[0]?.value.centAmount ?? 0;
      const priceB = b.masterVariant.prices?.[0]?.value.centAmount ?? 0;
      return direction === 'asc' ? priceA - priceB : priceB - priceA;
    });
  }
}

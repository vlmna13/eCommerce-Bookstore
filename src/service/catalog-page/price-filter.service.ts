export type PriceFilterState = {
  minPrice?: number;
  maxPrice?: number;
};

export default class PriceFilterService {
  public static buildFilter({
    minPrice,
    maxPrice,
  }: PriceFilterState): string | null {
    if (minPrice === undefined && maxPrice === undefined) return null;
    const min = minPrice === undefined ? 0 : Math.round(minPrice * 100);
    const max = maxPrice === undefined ? 99999999 : Math.round(maxPrice * 100);
    return `variants.prices.value.centAmount:range (${min} to ${max})`;
  }
}

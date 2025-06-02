import type { ProductProjection } from '@commercetools/platform-sdk';
import type { Author } from '../../view/catalog/author-filter.view';
export type AuthorFilterState = {
  authors?: string[];
};
export default class AuthorFilterService {
  public static getAuthorsFromProducts(
    products: ProductProjection[]
  ): Author[] {
    const authorsSet = new Set<string>();
    for (const product of products) {
      const variant = product.masterVariant;
      if (variant && Array.isArray(variant.attributes)) {
        for (const attribute of variant.attributes) {
          if (attribute.name === 'author') {
            if (typeof attribute.value === 'string') {
              authorsSet.add(attribute.value);
            }
            if (Array.isArray(attribute.value)) {
              for (const v of attribute.value) {
                if (typeof v === 'string') authorsSet.add(v);
              }
            }
          }
        }
      }
    }
    return [...authorsSet];
  }

  public static buildFilter({ authors }: AuthorFilterState): string | null {
    if (!authors || authors.length === 0) return null;
    if (authors.length === 1) {
      return `variants.attributes.author:"${authors[0]}"`;
    }
    return `variants.attributes.author:"${authors.join('","')}"`;
  }
}

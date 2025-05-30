import type { ProductProjection } from '@commercetools/platform-sdk';

export default class AuthorFilterService {
  public static getAuthorsFromProducts(
    products: ProductProjection[]
  ): { name: string }[] {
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
    return [...authorsSet].map((name) => ({ name }));
  }
}

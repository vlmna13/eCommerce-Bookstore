import CategoryService from './category.service';
import type { Category, ProductProjection } from '@commercetools/platform-sdk';

const ProductsService = {
  async getProductsForView(
    parent: Category | undefined
  ): Promise<{ products: ProductProjection[]; message?: string }> {
    if (!parent) {
      const products = await CategoryService.getProductsForCategory();
      return { products };
    }
    const products = await CategoryService.getProductsForCategory(parent.id);
    return { products };
  },
};

export default ProductsService;

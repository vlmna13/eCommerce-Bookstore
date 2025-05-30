import CategoryService from './category.service';
import type { Category, ProductProjection } from '@commercetools/platform-sdk';

enum messages {
  mainPageMessage = 'You may be interested in these books:',
  parentCategoryMessage = 'You may be interested in these books from the selected category:',
}

const ProductsService = {
  async getProductsForView(
    parent: Category | undefined,
    currentCategories: Category[]
  ): Promise<{ products: ProductProjection[]; message?: string }> {
    if (!parent) {
      const products = await CategoryService.getRandomProductsForCategory();
      return { products, message: messages.mainPageMessage };
    }
    if (currentCategories.length > 0) {
      const products = await CategoryService.getRandomProductsForCategory(
        parent.id
      );
      return { products, message: messages.parentCategoryMessage };
    }
    const products = await CategoryService.getAllProductsForCategory(parent.id);
    return { products };
  },
};

export default ProductsService;

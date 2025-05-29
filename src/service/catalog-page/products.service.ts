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
      // главная страница — 4 случайные книги и сообщение
      const products = await CategoryService.getRandomProductsForCategory();
      return { products, message: messages.mainPageMessage };
    }
    if (currentCategories.length > 0) {
      // родительская категория — 4 случайные книги из этой категории и сообщение
      const products = await CategoryService.getRandomProductsForCategory(
        parent.id
      );
      return { products, message: messages.parentCategoryMessage };
    }
    // конечная категория — все книги, сообщение не нужно
    const products = await CategoryService.getAllProductsForCategory(parent.id);
    return { products };
  },
};

export default ProductsService;

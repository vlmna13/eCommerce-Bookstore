import {
  getAllCategories,
  getProductsByCategory,
  getRandomProducts,
} from '../../shared/commerce-tools/client-methods';
import type { Category, ProductProjection } from '@commercetools/platform-sdk';

export default class CategoryService {
  public static async getAll(): Promise<Category[]> {
    return getAllCategories();
  }

  public static getRootCategories(categories: Category[]): Category[] {
    return categories.filter((cat) => !cat.parent);
  }

  public static getSubcategories(
    categories: Category[],
    parentId: string
  ): Category[] {
    return categories.filter((cat) => cat.parent && cat.parent.id === parentId);
  }

  public static async getRandomProductsForCategory(
    categoryId?: string
  ): Promise<ProductProjection[]> {
    if (categoryId) {
      const products = await getProductsByCategory(categoryId);
      // перемешиваем и берём 4 случайных
      return products.sort(() => Math.random() - 0.5).slice(0, 4);
    }
    // если нет категории — вернуть 4 случайных товара из всех
    return getRandomProducts(4);
  }

  public static async getAllProductsForCategory(
    categoryId: string
  ): Promise<ProductProjection[]> {
    return getProductsByCategory(categoryId);
  }

  public static getParentAndCategories(
    allCategories: Category[],
    rootCategories: Category[],
    slugs: string[]
  ): {
    parent: Category | undefined;
    currentCategories: Category[];
    crumbs: { label: string; category?: Category }[];
  } {
    let parent: Category | undefined;
    let currentCategories = rootCategories;
    const crumbs: { label: string; category?: Category }[] = [];
    for (const slug of slugs) {
      const found = allCategories.find(
        (cat) =>
          cat.slug &&
          cat.slug['en-US'] === slug &&
          (parent
            ? cat.parent && cat.parent.id === parent.id
            : cat.parent === undefined)
      );
      if (found) {
        crumbs.push({ label: found.name['en-US'], category: found });
        parent = found;
        currentCategories = CategoryService.getSubcategories(
          allCategories,
          found.id
        );
      }
    }
    if (crumbs.length > 0) {
      crumbs.unshift({ label: 'books' });
    }
    return { parent, currentCategories, crumbs };
  }
}

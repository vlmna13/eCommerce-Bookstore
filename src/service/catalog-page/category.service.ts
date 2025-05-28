import { getAllCategories } from '../../shared/commerce-tools/client-methods';
import type { Category } from '@commercetools/platform-sdk';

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
}

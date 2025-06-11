import CategoryService from './category.service';
import ProductsService from './products.service';
import CatalogFilterService from './filter.service';
import AuthorFilterService from './author-filter.service';
import type { Category, ProductProjection } from '@commercetools/platform-sdk';
import type { CatalogFilterState } from './filter.service';
import type { Author } from '../../view/catalog/author-filter.view';

export type ParentAndCategoriesResult = {
  parent: Category | undefined;
  currentCategories: Category[];
  crumbs: { label: string; category?: Category }[];
};

export default class CatalogService {
  public static async getAllCategories(): Promise<Category[]> {
    return CategoryService.getAll();
  }

  public static getRootCategories(categories: Category[]): Category[] {
    return CategoryService.getRootCategories(categories);
  }

  public static getSubcategories(
    categories: Category[],
    parentId: string
  ): Category[] {
    return CategoryService.getSubcategories(categories, parentId);
  }

  public static getParentAndCategories(
    allCategories: Category[],
    rootCategories: Category[],
    slugs: string[]
  ): ParentAndCategoriesResult {
    return CategoryService.getParentAndCategories(
      allCategories,
      rootCategories,
      slugs
    );
  }
  public static async getFilteredProducts(
    filterState: CatalogFilterState
  ): Promise<ProductProjection[]> {
    const products =
      await CatalogFilterService.getFilteredProducts(filterState);
    return products;
  }

  public static async getProductsPage(
    page: number,
    perPage: number,
    filterState: CatalogFilterState
  ): Promise<{ products: ProductProjection[]; total: number }> {
    const result = await ProductsService.getProductsPage(
      page,
      perPage,
      filterState
    );
    return result;
  }

  public static getAuthorsFromProducts(
    products: ProductProjection[]
  ): Author[] {
    return AuthorFilterService.getAuthorsFromProducts(products);
  }
}

import CategoryService from '../../service/catalog-page/category.service';
import ProductsService from '../../service/catalog-page/products.service';
import CatalogFilterService from '../../service/catalog-page/catalog-filter.service';
import AuthorFilterService from '../../service/catalog-page/author-filter.service';
import type { Category, ProductProjection } from '@commercetools/platform-sdk';
import type { CatalogFilterState } from '../../service/catalog-page/catalog-filter.service';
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

  public static async getProductsForView(
    parent: Category | undefined,
    currentCategories: Category[]
  ): Promise<{ products: ProductProjection[]; message?: string }> {
    return ProductsService.getProductsForView(parent, currentCategories);
  }
  public static async getFilteredProducts(
    filterState: CatalogFilterState
  ): Promise<ProductProjection[]> {
    return CatalogFilterService.getFilteredProducts(filterState);
  }

  public static getAuthorsFromProducts(
    products: ProductProjection[]
  ): Author[] {
    return AuthorFilterService.getAuthorsFromProducts(products);
  }
}

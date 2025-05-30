import CatalogView from '../../view/catalog/catalog.view';
import CategoryService from '../../service/catalog-page/category.service';
import CatalogUrlService from '../../service/catalog-page/catalog-url.service';
import { buildCategoryBreadcrumbs } from '../../service/catalog-page/breadcrumbs.service';
import type { Category, ProductProjection } from '@commercetools/platform-sdk';
import ProductsService from '../../service/catalog-page/products.service';
import AuthorFilterView from '../../view/catalog/author-filter.view';
import AuthorFilterService from '../../service/catalog-page/author-filter.service';
import CatalogFilterService from '../../service/catalog-page/catalog-filter.service';
import CatalogFiltersManager from './filter.component';

export default class CatalogComponent {
  private view: CatalogView;
  private allCategories: Category[] = [];
  private rootCategories: Category[] = [];
  private crumbs: { label: string; category?: Category }[] = [];
  private filtersManager = new CatalogFiltersManager();

  constructor() {
    this.view = new CatalogView((category) => {
      void this.onCategoryClick(category);
    });
    void this.initCategories();
  }

  public getNode(): HTMLElement {
    return this.view.getNode();
  }

  private async initCategories(): Promise<void> {
    try {
      this.allCategories = await CategoryService.getAll();
      this.rootCategories = CategoryService.getRootCategories(
        this.allCategories
      );
      await this.syncFromHash();
    } catch {
      this.view.showError('Something went wrong. Please, try again later.');
    }
  }

  private async syncFromHash(): Promise<void> {
    const slugs = CatalogUrlService.parseCatalogUrl(
      CatalogUrlService.getHash()
    );

    const { parent, currentCategories, crumbs } =
      CategoryService.getParentAndCategories(
        this.allCategories,
        this.rootCategories,
        slugs
      );

    // обновляем выбранную категорию в состоянии фильтров
    this.filtersManager.filterState.categoryId = parent?.id;

    this.crumbs = crumbs;
    this.view.setCategories(currentCategories);
    this.view.setTitle(parent ? parent.name['en-US'] : 'books');
    this.updateBreadcrumbs();

    let products: ProductProjection[] = [];
    let message: string | undefined = '';
    try {
      const result = await ProductsService.getProductsForView(
        parent,
        currentCategories
      );
      products = result.products;
      message = result.message;
      this.view.productsView.setProducts(products, message);
    } catch {
      this.view.productsView.showError('Error loading items. Try again later.');
      return;
    }

    // только для последней категории
    if (parent && currentCategories.length === 0) {
      const authors = AuthorFilterService.getAuthorsFromProducts(products);

      // удаляем старый фильтр, если он есть
      if (this.filtersManager.authorFilterView) {
        this.filtersManager.authorFilterView.getNode().remove();
        this.filtersManager.authorFilterView = undefined;
      }

      if (authors.length > 0) {
        this.filtersManager.authorFilterView = new AuthorFilterView(
          authors,
          this.onAuthorFilterChange
        );
        this.view.productsView
          .getNode()
          .before(this.filtersManager.authorFilterView.getNode());
      }
    } else {
      // если не последняя категория — убираем фильтр
      if (this.filtersManager.authorFilterView) {
        this.filtersManager.authorFilterView.getNode().remove();
        this.filtersManager.authorFilterView = undefined;
      }
    }
  }

  private onCategoryClick = (category: Category): void => {
    const slugs: string[] = [];
    let current: Category | undefined = category;
    while (current) {
      slugs.unshift(current.slug['en-US']);
      const parentId: string | undefined = current.parent && current.parent.id;
      current = parentId
        ? this.allCategories.find((cat) => cat.id === parentId)
        : undefined;
    }
    const newHash = CatalogUrlService.buildCatalogHash(slugs);
    CatalogUrlService.setHash(newHash);
  };

  private updateBreadcrumbs(): void {
    if (this.crumbs.length < 2) {
      this.view.setBreadcrumbs([]);
      return;
    }
    const crumbs = buildCategoryBreadcrumbs(this.crumbs, (slugs) => {
      const newHash = CatalogUrlService.buildCatalogHash(slugs);
      CatalogUrlService.setHash(newHash);
    });
    this.view.setBreadcrumbs(crumbs);
  }

  private onAuthorFilterChange = (selectedAuthors: string[]): void => {
    this.filtersManager.filterState.authors = selectedAuthors;
    void this.updateProducts();
  };

  private async updateProducts(): Promise<void> {
    try {
      const products = await CatalogFilterService.getFilteredProducts(
        this.filtersManager.filterState
      );
      this.view.productsView.setProducts(products);
    } catch {
      this.view.productsView.showError(
        'Error loading filtered items. Try again later.'
      );
    }
  }
}

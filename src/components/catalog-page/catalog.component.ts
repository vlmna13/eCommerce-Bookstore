import CatalogView from '../../view/catalog/catalog.view';
import CatalogService from '../../service/catalog-page/catalog.service';
import FiltersController from './filters.component';
import CatalogUrlService from '../../service/catalog-page/catalog-url.service';
import { buildCategoryBreadcrumbs } from '../../service/catalog-page/breadcrumbs.service';
import type { Category, ProductProjection } from '@commercetools/platform-sdk';
import type { CatalogFilterState } from '../../service/catalog-page/filter.service';

export default class CatalogComponent {
  private view: CatalogView;
  private allCategories: Category[] = [];
  private rootCategories: Category[] = [];
  private crumbs: { label: string; category?: Category }[] = [];
  private filterState: CatalogFilterState = {};
  private filtersController: FiltersController;

  constructor() {
    this.view = new CatalogView(this.onCategoryClick);
    this.filtersController = new FiltersController(this.filterState, () => {
      void this.updateProducts();
    });
    void this.initCategories();
  }

  public getNode(): HTMLElement {
    return this.view.getNode();
  }

  private async initCategories(): Promise<void> {
    try {
      this.allCategories = await CatalogService.getAllCategories();
      this.rootCategories = CatalogService.getRootCategories(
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
      CatalogService.getParentAndCategories(
        this.allCategories,
        this.rootCategories,
        slugs
      );

    this.filterState.categoryId = parent?.id;
    this.crumbs = crumbs;
    this.view.setCategories(currentCategories);
    this.view.setTitle(parent ? parent.name['en-US'] : 'books');
    this.updateBreadcrumbs();

    let products: ProductProjection[] = [];
    try {
      const result = await CatalogService.getProductsForView(
        parent,
        currentCategories
      );
      products = result.products;
      this.view.productsView.setProducts(products);
    } catch {
      this.view.productsView.showError('Error loading items. Try again later.');
      this.filtersController.clear(this.view);
      return;
    }

    // if (parent && currentCategories.length === 0) {
    //   const authors = CatalogService.getAuthorsFromProducts(products);
    //   this.filtersController.render(authors, this.view);
    // } else {
    //   this.filtersController.clear(this.view);
    // }
    const authors = CatalogService.getAuthorsFromProducts(products);
    this.filtersController.render(authors, this.view);
  }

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

  private updateProducts = async (): Promise<void> => {
    try {
      const products = await CatalogService.getFilteredProducts(
        this.filterState
      );
      this.view.productsView.setProducts(products);
    } catch {
      this.view.productsView.showError(
        'Error loading filtered items. Try again later.'
      );
    }
  };
}

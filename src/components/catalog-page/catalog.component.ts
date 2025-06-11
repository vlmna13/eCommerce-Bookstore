import CatalogView from '../../view/catalog/catalog.view';
import CatalogService from '../../service/catalog-page/catalog.service';
import FiltersController from './filters.component';
import CatalogUrlService from '../../service/catalog-page/catalog-url.service';
import { buildCategoryBreadcrumbs } from '../../service/catalog-page/breadcrumbs.service';
import type { Category } from '@commercetools/platform-sdk';
import type { CatalogFilterState } from '../../service/catalog-page/filter.service';
import PaginationComponent from './pagination.component';

const BOOKS_PER_PAGE = 8;

export default class CatalogComponent {
  private view: CatalogView;
  private allCategories: Category[] = [];
  private rootCategories: Category[] = [];
  private crumbs: { label: string; category?: Category }[] = [];
  private filterState: CatalogFilterState = {};
  private filtersController: FiltersController;
  private paginationComponent: PaginationComponent;
  private currentPage = 1;
  private totalPages = 1;

  constructor() {
    this.view = new CatalogView(this.onCategoryClick);
    this.filtersController = new FiltersController(this.filterState, () => {
      this.currentPage = 1;
      void this.updateAuthorsAndProducts(1);
    });
    this.paginationComponent = new PaginationComponent(this.onPageChange);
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

    this.currentPage = 1;
    await this.updateAuthorsAndProducts(1);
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

  private onPageChange = (page: number): void => {
    this.currentPage = page;
    void this.updateAuthorsAndProducts(page);
  };

  private async updateAuthorsAndProducts(page: number): Promise<void> {
    try {
      const filterForAuthors = {
        categoryId: this.filterState.categoryId,
        minPrice: this.filterState.minPrice,
        maxPrice: this.filterState.maxPrice,
        onlyDiscounted: this.filterState.onlyDiscounted,
        searchTerm: this.filterState.searchTerm,
      };
      const allFilteredProducts =
        await CatalogService.getFilteredProducts(filterForAuthors);
      const allAuthors =
        CatalogService.getAuthorsFromProducts(allFilteredProducts);
      this.filtersController.render(
        allAuthors,
        this.filterState.authors ?? [],
        this.view
      );
      const { products, total } = await CatalogService.getProductsPage(
        page,
        BOOKS_PER_PAGE,
        this.filterState
      );
      this.totalPages = Math.max(1, Math.ceil(total / BOOKS_PER_PAGE));
      this.currentPage = page;
      this.view.setProducts(products);
      this.paginationComponent.render(this.currentPage, this.totalPages);
      this.view.setPagination(this.paginationComponent.getNode());
    } catch {
      this.view.productsView.showError('Error loading items. Try again later.');
      this.filtersController.clear(this.view);
    }
  }
}

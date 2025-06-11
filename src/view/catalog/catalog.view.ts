import BaseComponent from '../../shared/base-component';
import { TitleComponent } from '../../components/catalog-page/title.component';
import CategoriesView from './categories.view';
import BreadcrumbsView from './breadcrumbs.view';
import type { Category, ProductProjection } from '@commercetools/platform-sdk';
import type { Breadcrumb } from './breadcrumbs.view';
import ProductsView from './products.view';
import FiltersFormView from './filters-form.view';
import type { FiltersFormViewParameters } from './filters-form.view';
import './catalog-style.css';

export default class CatalogView extends BaseComponent<'main'> {
  public readonly categoriesView: CategoriesView;
  public readonly titleView: TitleComponent;
  public readonly breadcrumbsView: BreadcrumbsView;
  public productsView: ProductsView;
  private filtersFormView: FiltersFormView;
  private content: BaseComponent<'div'>;
  private mainWrapper: BaseComponent<'div'>;

  constructor(onCategoryClick: (category: Category) => void) {
    super({ tag: 'main', className: ['catalog-page-wrapper'] });

    this.titleView = new TitleComponent();
    this.titleView.show(this.getNode());

    this.breadcrumbsView = new BreadcrumbsView();
    this.getNode().append(this.breadcrumbsView.getNode());

    this.categoriesView = new CategoriesView(onCategoryClick);
    this.getNode().append(this.categoriesView.getNode());

    this.filtersFormView = new FiltersFormView();
    this.productsView = new ProductsView();

    this.mainWrapper = new BaseComponent<'div'>({
      tag: 'div',
      className: ['catalog-main-wrapper'],
    });
    this.mainWrapper.getNode().append(this.productsView.getNode());
    this.content = new BaseComponent<'div'>({
      tag: 'div',
      className: ['catalog-content'],
    });
    this.content
      .getNode()
      .append(this.filtersFormView.getNode(), this.mainWrapper.getNode());

    this.getNode().append(this.content.getNode());
  }

  public setFiltersForm(parameters: FiltersFormViewParameters): void {
    this.filtersFormView.renderAuthorsAndDiscount(
      parameters.authors,
      parameters.selectedAuthors,
      parameters.onAuthorChange,
      parameters.onDiscountChange,
      parameters.titleSortDirection,
      parameters.onTitleSortChange,
      parameters.priceSortDirection,
      parameters.onPriceSortChange,
      parameters.searchTerm,
      parameters.onSearchChange,
      parameters.minPrice,
      parameters.maxPrice,
      parameters.onPriceChange
    );
    this.filtersFormView.show();
  }

  public hideFiltersForm(): void {
    this.filtersFormView.hide();
  }

  public setCategories(categories: Category[]): void {
    this.categoriesView.setCategories(categories);
  }

  public setTitle(title: string): void {
    this.titleView.setTitle(title);
  }

  public setBreadcrumbs(crumbs: Breadcrumb[]): void {
    this.breadcrumbsView.setCrumbs(crumbs);
  }

  public clearFiltersForm(): void {
    this.filtersFormView.clear();
    this.filtersFormView.hide();
  }

  public setProducts(products: ProductProjection[]): void {
    this.productsView.setProducts(products);
  }

  public setPagination(paginationNode: HTMLElement): void {
    this.mainWrapper.getNode().append(paginationNode);
  }

  public showError(message: string): void {
    this.titleView.setTitle('');
    this.categoriesView.setCategories([]);
    this.breadcrumbsView.setCrumbs([]);
    this.productsView.showError(message);
  }
}

import BaseComponent from '../../shared/base-component';
import { TitleComponent } from '../../components/catalog-page/title.component';
import CategoriesView from './categories.view';
import BreadcrumbsView from './breadcrumbs.view';
import type { Category } from '@commercetools/platform-sdk';
import type { Breadcrumb } from './breadcrumbs.view';
import ProductsView from './products.view';

export default class CatalogView extends BaseComponent<'main'> {
  public readonly categoriesView: CategoriesView;
  public readonly titleView: TitleComponent;
  public readonly breadcrumbsView: BreadcrumbsView;
  public readonly productsView: ProductsView;

  constructor(onCategoryClick: (category: Category) => void) {
    super({ tag: 'main', className: ['page-wrapper'] });

    this.titleView = new TitleComponent();
    this.titleView.show(this.getNode());

    this.breadcrumbsView = new BreadcrumbsView();
    this.getNode().append(this.breadcrumbsView.getNode());

    this.categoriesView = new CategoriesView(onCategoryClick);
    this.getNode().append(this.categoriesView.getNode());

    this.productsView = new ProductsView();
    this.getNode().append(this.productsView.getNode());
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

  public showError(message: string): void {
    this.titleView.setTitle('');
    this.categoriesView.setCategories([]);
    this.breadcrumbsView.setCrumbs([]);
    this.productsView.showError(message);
  }
}

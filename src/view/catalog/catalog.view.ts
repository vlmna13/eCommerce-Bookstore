import BaseComponent from '../../shared/base-component';
import { TitleComponent } from '../../components/catalog-page/title.component';
import './style.css';
import CategoriesView from './categories.view';
import type { Category } from '@commercetools/platform-sdk';

export default class CatalogView extends BaseComponent<'main'> {
  private categoriesView: CategoriesView;
  private titleView: TitleComponent;

  constructor(rootCategories: Category[] = []) {
    super({
      tag: 'main',
      className: ['page-wrapper'],
    });

    this.titleView = new TitleComponent();
    this.titleView.show(this.getNode());

    this.categoriesView = new CategoriesView(
      this.titleView,
      (subcategories: Category[]) =>
        this.categoriesView.setCategories(subcategories)
    );
    this.categoriesView.show(this.getNode());
    this.categoriesView.setCategories(rootCategories);
  }

  public setCategories(data: Category[]): void {
    this.categoriesView.setCategories(data);
  }
}

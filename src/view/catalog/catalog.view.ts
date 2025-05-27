import BaseComponent from '../../shared/base-component';
import { TitleComponent } from '../../components/catalog-page/title.component';
import './style.css';
import CategoriesView from './categories.view';
import type { Category } from '@commercetools/platform-sdk';
import BreadcrumbsView from './bread-crumbs.view';
import { getAllCategories } from '../../shared/commerce-tools/client-methods';

export default class CatalogView extends BaseComponent<'main'> {
  private categoriesView: CategoriesView;
  private titleView: TitleComponent;
  private breadcrumbsView: BreadcrumbsView;
  private crumbs: { label: string; category?: Category }[] = [];
  private rootCategories: Category[];

  constructor(rootCategories: Category[] = []) {
    super({
      tag: 'main',
      className: ['page-wrapper'],
    });
    this.rootCategories = rootCategories;
    this.titleView = new TitleComponent();
    this.titleView.show(this.getNode());
    this.breadcrumbsView = new BreadcrumbsView();
    this.getNode().append(this.breadcrumbsView.getNode());

    this.categoriesView = new CategoriesView(
      this.titleView,
      (subcategories: Category[], selectedCategory?: Category) => {
        if (selectedCategory) {
          if (this.crumbs.length === 0) {
            this.crumbs.push({ label: 'books' });
          }
          this.crumbs.push({
            label: selectedCategory.name['en-US'],
            category: selectedCategory,
          });
          this.updateBreadcrumbs();
        }
        this.categoriesView.setCategories(subcategories);
      }
    );
    this.categoriesView.show(this.getNode());
    this.categoriesView.setCategories(this.rootCategories);
  }

  public setCategories(data: Category[]): void {
    this.categoriesView.setCategories(data);
  }

  private updateBreadcrumbs(): void {
    if (this.crumbs.length < 2) {
      this.breadcrumbsView.setCrumbs([]);
      return;
    }
    const crumbsWithHandlers = this.crumbs.map((crumb, index) => ({
      label: crumb.label,
      onClick:
        index < this.crumbs.length - 1
          ? async (): Promise<void> => {
              this.crumbs = this.crumbs.slice(0, index + 1);
              if (crumb.category) {
                const allCategories = await getAllCategories();
                const subcategories = allCategories.filter(
                  (cat) => cat.parent && cat.parent.id === crumb.category!.id
                );
                this.categoriesView.setCategories(subcategories);
                this.titleView.setTitle(crumb.label);
              } else {
                this.crumbs = [];
                this.categoriesView.setCategories(this.rootCategories);
                this.titleView.setTitle('books');
              }
              this.updateBreadcrumbs();
            }
          : undefined,
    }));
    this.breadcrumbsView.setCrumbs(crumbsWithHandlers);
  }
}

import BaseComponent from '../../shared/base-component';
import { TitleComponent } from '../../components/catalog-page/title.component';
import './style.css';
import CategoriesView from './categories.view';
import type { Category } from '@commercetools/platform-sdk';
import BreadcrumbsView from './breadcrumbs.view';
import { getAllCategories } from '../../shared/commerce-tools/client-methods';

export default class CatalogView extends BaseComponent<'main'> {
  private categoriesView: CategoriesView;
  private titleView: TitleComponent;
  private breadcrumbsView: BreadcrumbsView;
  private crumbs: { label: string; category?: Category }[] = [];
  private rootCategories: Category[];
  private allCategories: Category[] = [];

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
    void this.initCategories();
  }

  public setCategories(data: Category[]): void {
    this.categoriesView.setCategories(data);
  }

  public syncFromHash(): void {
    const hash = globalThis.location.hash.replace(/^#\/?/, '');
    const parts = hash.split('/').filter(Boolean);
    const slugs = parts[0] === 'catalog' ? parts.slice(1) : parts;
    this.crumbs = [];
    let parent: Category | undefined;
    let currentCategories = this.rootCategories;
    for (const slug of slugs) {
      const found = this.allCategories?.find(
        (cat) =>
          cat.slug?.['en-US'] === slug &&
          (parent ? cat.parent?.id === parent.id : !cat.parent)
      );
      if (found) {
        this.crumbs.push({
          label: found.name['en-US'],
          category: found,
        });
        parent = found;
        currentCategories = this.allCategories.filter(
          (cat) => cat.parent && cat.parent.id === found.id
        );
      }
    }
    if (this.crumbs.length > 0) {
      this.crumbs.unshift({ label: 'books' });
    }
    this.categoriesView.setCategories(currentCategories);
    this.titleView.setTitle(parent ? parent.name['en-US'] : 'books');
    this.updateBreadcrumbs();
  }

  private async initCategories(): Promise<void> {
    this.allCategories = await getAllCategories();
    globalThis.addEventListener('hashchange', () => this.syncFromHash());
    this.syncFromHash();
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
              const slugs = this.crumbs
                .slice(1, index + 1)
                .map((c) => c.category?.slug?.['en-US'])
                .filter(Boolean);
              const newHash = `/catalog/books${slugs.length > 0 ? '/' + slugs.join('/') : ''}`;
              if (globalThis.location.hash === `#${newHash}`) {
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
              } else {
                globalThis.location.hash = newHash;
              }
            }
          : undefined,
    }));
    this.breadcrumbsView.setCrumbs(crumbsWithHandlers);
  }
}

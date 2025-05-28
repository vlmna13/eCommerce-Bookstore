import CatalogView from '../../view/catalog/catalog.view';
import CategoryService from '../../service/catalog-page/category.service';
import CatalogUrlService from '../../service/catalog-page/catalog-url.service';
import { buildCategoryBreadcrumbs } from '../../service/catalog-page/breadcrumbs.service';
import type { Category } from '@commercetools/platform-sdk';

export default class CatalogComponent {
  private view: CatalogView;
  private allCategories: Category[] = [];
  private rootCategories: Category[] = [];
  private crumbs: { label: string; category?: Category }[] = [];

  constructor() {
    this.view = new CatalogView(this.onCategoryClick);
    CatalogUrlService.addHashChangeListener(() => this.syncFromHash());
    void this.initCategories();
  }

  public getNode(): HTMLElement {
    return this.view.getNode();
  }

  private async initCategories(): Promise<void> {
    this.allCategories = await CategoryService.getAll();
    this.rootCategories = CategoryService.getRootCategories(this.allCategories);
    this.syncFromHash();
  }

  private syncFromHash(): void {
    const slugs = CatalogUrlService.parseCatalogUrl(
      CatalogUrlService.getHash()
    );
    this.crumbs = [];
    let parent: Category | undefined;
    let currentCategories = this.rootCategories;
    for (const slug of slugs) {
      const found = this.allCategories.find(
        (cat) =>
          cat.slug &&
          cat.slug['en-US'] === slug &&
          (parent
            ? cat.parent && cat.parent.id === parent.id
            : cat.parent === undefined)
      );
      if (found) {
        this.crumbs.push({ label: found.name['en-US'], category: found });
        parent = found;
        currentCategories = CategoryService.getSubcategories(
          this.allCategories,
          found.id
        );
      }
    }
    if (this.crumbs.length > 0) {
      this.crumbs.unshift({ label: 'books' });
    }
    this.view.setCategories(currentCategories);
    this.view.setTitle(parent ? parent.name['en-US'] : 'books');
    this.updateBreadcrumbs();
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
}

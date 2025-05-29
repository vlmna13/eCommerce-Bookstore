import CatalogView from '../../view/catalog/catalog.view';
import CategoryService from '../../service/catalog-page/category.service';
import CatalogUrlService from '../../service/catalog-page/catalog-url.service';
import { buildCategoryBreadcrumbs } from '../../service/catalog-page/breadcrumbs.service';
import type { Category } from '@commercetools/platform-sdk';
import ProductsService from '../../service/catalog-page/products.service';

export default class CatalogComponent {
  private view: CatalogView;
  private allCategories: Category[] = [];
  private rootCategories: Category[] = [];
  private crumbs: { label: string; category?: Category }[] = [];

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
    this.allCategories = await CategoryService.getAll();
    this.rootCategories = CategoryService.getRootCategories(this.allCategories);
    await this.syncFromHash();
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

    this.crumbs = crumbs;
    this.view.setCategories(currentCategories);
    this.view.setTitle(parent ? parent.name['en-US'] : 'books');
    this.updateBreadcrumbs();

    const { products, message } = await ProductsService.getProductsForView(
      parent,
      currentCategories
    );
    this.view.productsView.setProducts(products, message);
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

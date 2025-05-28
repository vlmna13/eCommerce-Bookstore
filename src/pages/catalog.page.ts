import { getAllCategories } from '../shared/commerce-tools/client-methods';
import CatalogView from '../view/catalog/catalog.view';

export default class CatalogComponent {
  private view?: CatalogView;
  private categoriesLoaded = false;

  public async showPage(): Promise<void> {
    if (!this.categoriesLoaded) {
      try {
        const categories = await getAllCategories();
        const rootCategories = categories.filter(
          (category) => !category.parent
        );
        this.view = new CatalogView(rootCategories);
        this.view.setCategories(rootCategories);
        this.categoriesLoaded = true;
      } catch (error) {
        console.error('Ошибка при получении категорий:', error);
        this.view = new CatalogView([]);
      }
    }
    if (this.view) {
      document.body.append(this.view.getNode());
    }
  }

  public destroy(): void {
    this.view?.destroy();
  }
}

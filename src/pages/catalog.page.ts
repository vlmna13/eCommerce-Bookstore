import { getAllCategories } from '../shared/commerce-tools/client-methods';
import CatalogWiew from '../view/catalog/catalog.view';

export default class CatalogComponent {
  private view: CatalogWiew;

  constructor() {
    this.view = new CatalogWiew();
    getAllCategories()
      .then((categories) => {
        const rootCategories = categories.filter(
          (category) => !category.parent
        );
        console.log('Root Categories:', rootCategories);
        this.view.setCategories(rootCategories);
      })
      .catch((error) => {
        console.error('Ошибка при получении категорий:', error);
      });
  }

  public render(): void {
    document.body.append(this.view.getNode());
  }
}

import { getAllCategories } from '../shared/commerce-tools/client-methods';
import CatalogView from '../view/catalog/catalog.view';

export default class CatalogComponent {
  private view?: CatalogView;
  constructor() {
    getAllCategories()
      .then((categories) => {
        const rootCategories = categories.filter(
          (category) => !category.parent
        );
        console.log('Root Categories:', rootCategories);
        this.view = new CatalogView(rootCategories); // <-- передаём rootCategories!
        this.view.setCategories(rootCategories);
        this.render();
      })
      .catch((error) => {
        console.error('Ошибка при получении категорий:', error);
      });
  }

  public render(): void {
    if (this.view) {
      document.body.append(this.view.getNode());
    }
  }
}

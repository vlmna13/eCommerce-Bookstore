import type { TitleComponent } from '../../components/catalog-page/title.component';
import { getAllCategories } from '../../shared/commerce-tools/client-methods';
import type CategoryView from '../../view/catalog/category.view';
import type { Category } from '@commercetools/platform-sdk';

export default class CategoryService {
  private title: TitleComponent;
  private onCategoryChange: (
    subcategories: Category[],
    selectedCategory: Category
  ) => void;

  constructor(
    title: TitleComponent,
    onCategoryChange: (
      subcategories: Category[],
      selectedCategory: Category
    ) => void
  ) {
    this.title = title;
    this.onCategoryChange = onCategoryChange;
  }

  public attach(categoryView: CategoryView, category: Category): void {
    categoryView.getNode().addEventListener('click', () => {
      void this.handleCategoryClick(category);
    });
  }

  private async handleCategoryClick(category: Category): Promise<void> {
    this.title.setTitle(category.name['en-US']);
    const allCategories = await getAllCategories();
    const subcategories = allCategories.filter(
      (cat) => cat.parent && cat.parent.id === category.id
    );
    this.onCategoryChange(subcategories, category);
  }
}

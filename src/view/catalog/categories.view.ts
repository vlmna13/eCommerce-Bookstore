import type { TitleComponent } from '../../components/catalog-page/title.component';
import CategoryService from '../../service/catalog-page/category.service';
import BaseComponent from '../../shared/base-component';
import CategoryView from './category.view';
import type { Category } from '@commercetools/platform-sdk';

export default class CategoriesView extends BaseComponent<'div'> {
  private categoryService: CategoryService;

  constructor(
    title: TitleComponent,
    onCategoryChange: (
      subcategories: Category[],
      selectedCategory?: Category
    ) => void
  ) {
    super({
      tag: 'div',
      className: ['category-wrapper'],
    });
    this.categoryService = new CategoryService(title, onCategoryChange);
  }

  public setCategories(categories: Category[]): void {
    this.getNode().innerHTML = '';
    categories.forEach((category) => {
      const categoryView = new CategoryView();
      categoryView.setCategory(category.name['en-US']);
      categoryView.setCategoryId(category.id);
      this.getNode().append(categoryView.getNode());
      this.categoryService.attach(categoryView, category);
    });
  }

  public show(parent: HTMLElement): void {
    parent.append(this.getNode());
  }
}

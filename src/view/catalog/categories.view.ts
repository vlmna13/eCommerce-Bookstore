import BaseComponent from '../../shared/base-component';
import CategoryView from './category.view';
import type { Category } from '@commercetools/platform-sdk';

export default class CategoriesView extends BaseComponent<'div'> {
  constructor(private onCategoryClick: (category: Category) => void) {
    super({ tag: 'div', className: ['catalog-category-wrapper'] });
  }

  public setCategories(categories: Category[]): void {
    const node = this.getNode();
    while (node.firstChild) {
      node.firstChild.remove();
    }
    categories.forEach((category) => {
      const categoryView = new CategoryView();
      categoryView.setCategory(category.name['en-US']);
      categoryView.setCategoryId(category.id);

      node.append(categoryView.getNode());
      categoryView.getNode().addEventListener('click', () => {
        this.onCategoryClick(category);
      });
    });
  }

  public show(parent: HTMLElement): void {
    parent.append(this.getNode());
  }
}

import BaseComponent from '../../shared/base-component';

export default class CategoryView extends BaseComponent<'p'> {
  private category: string = '';
  private categoryId: string = '';
  constructor() {
    super({
      tag: 'p',
      className: ['catalog-category'],
    });
  }

  public setCategory(category: string): void {
    this.category = category;
    this.getNode().textContent = this.category;
  }

  public getCategory(): string {
    return this.category;
  }

  public setCategoryId(categoryId: string): void {
    this.categoryId = categoryId;
  }

  public getCategoryId(): string {
    return this.categoryId;
  }
}

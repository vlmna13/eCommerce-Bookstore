import BaseComponent from '../../shared/base-component';
import { ToggleCheckboxComponent } from '../../shared/checkbox.component';

export type AuthorFilterChangeHandler = (selectedAuthors: string[]) => void;
export type Author = string;
import './catalog-style.css';

export default class AuthorFilterView extends BaseComponent<'div'> {
  private checkboxes: Map<string, ToggleCheckboxComponent> = new Map();

  constructor(authors: Author[], onChange: AuthorFilterChangeHandler) {
    super({ tag: 'div', className: ['catalog-author-filter'] });

    const title = new BaseComponent({
      tag: 'h3',
      className: ['catalog-filter-title'],
      content: 'Authors:',
    });
    this.getNode().append(title.getNode());

    authors.forEach((author) => {
      const checkbox = new ToggleCheckboxComponent(this.getNode(), author, () =>
        this.emitChange(onChange)
      );
      this.checkboxes.set(author, checkbox);
      this.getNode().append(checkbox.getNode());
    });
  }

  public updateAuthors(
    authors: Author[],
    onChange: AuthorFilterChangeHandler
  ): void {
    // Уничтожить старые чекбоксы
    this.checkboxes.forEach((checkbox) => checkbox.destroy());
    this.checkboxes.clear();
    // Удалить старые DOM-элементы (кроме заголовка)
    while (this.getNode().children.length > 1) {
      this.getNode().lastChild?.remove();
    }
    // Создать новые чекбоксы
    authors.forEach((author) => {
      const checkbox = new ToggleCheckboxComponent(this.getNode(), author, () =>
        this.emitChange(onChange)
      );
      this.checkboxes.set(author, checkbox);
      this.getNode().append(checkbox.getNode());
    });
  }

  private emitChange(onChange: AuthorFilterChangeHandler): void {
    const selected: string[] = [];
    for (const [author, checkbox] of this.checkboxes.entries()) {
      if (checkbox.isChecked()) selected.push(author);
    }
    onChange(selected);
  }
}

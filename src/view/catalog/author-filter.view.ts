import BaseComponent from '../../shared/base-component';
import { ToggleCheckboxComponent } from '../../shared/checkbox.component';

export type AuthorFilterChangeHandler = (selectedAuthors: string[]) => void;
export type Author = { name: string; id?: string };
import './style.css';

export default class AuthorFilterView extends BaseComponent<'div'> {
  private checkboxes: Map<string, ToggleCheckboxComponent> = new Map();

  constructor(authors: Author[], onChange: AuthorFilterChangeHandler) {
    super({ tag: 'div', className: ['author-filter'] });

    const title = new BaseComponent({
      tag: 'h3',
      className: ['filter-title'],
      content: 'Authors:',
    });
    this.getNode().append(title.getNode());

    authors.forEach((author) => {
      const checkbox = new ToggleCheckboxComponent(
        this.getNode(),
        author.name,
        () => this.emitChange(onChange)
      );
      this.checkboxes.set(author.name, checkbox);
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

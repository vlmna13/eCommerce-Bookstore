import BaseComponent from '../../shared/base-component';

export type AuthorFilterChangeHandler = (selectedAuthors: string[]) => void;
export type Author = { name: string; id?: string };

export default class AuthorFilterView extends BaseComponent<'form'> {
  private checkboxes: Map<string, HTMLInputElement> = new Map();

  constructor(authors: Author[], onChange: AuthorFilterChangeHandler) {
    super({ tag: 'form', className: ['author-filter'] });
    const title = new BaseComponent({
      tag: 'h3',
      className: ['author-filter-title'],
      content: 'Authors:',
    });
    this.getNode().append(title.getNode());

    authors.forEach((author) => {
      const label = new BaseComponent({
        tag: 'label',
        className: ['author-filter-label'],
      });
      const checkbox = new BaseComponent({
        tag: 'input',
        className: ['author-filter-checkbox'],
      });
      checkbox.getNode().setAttribute('type', 'checkbox');
      checkbox.getNode().setAttribute('value', author.name);
      checkbox
        .getNode()
        .addEventListener('change', () => this.emitChange(onChange));

      const text = new BaseComponent({
        tag: 'span',
        className: ['author-filter-text'],
        content: ` ${author.name}`,
      });

      label.getNode().append(checkbox.getNode());
      label.getNode().append(text.getNode());
      this.getNode().append(label.getNode());
      const checkboxNode = checkbox.getNode();
      if (checkboxNode instanceof HTMLInputElement) {
        this.checkboxes.set(author.name, checkboxNode);
      }
    });
  }

  private emitChange(onChange: AuthorFilterChangeHandler): void {
    const selected = [];
    for (const [author, checkbox] of this.checkboxes.entries()) {
      if (checkbox.checked) selected.push(author);
    }
    onChange(selected);
  }
}

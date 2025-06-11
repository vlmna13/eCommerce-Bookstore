import BaseComponent from '../../shared/base-component';
import { ToggleCheckboxComponent } from '../../shared/checkbox.component';
import './catalog-style.css';

export type AuthorFilterChangeHandler = (selectedAuthors: string[]) => void;
export type Author = string;

const MAX_VISIBLE_AUTHORS = 10;

export default class AuthorFilterView extends BaseComponent<'div'> {
  private checkboxes: Map<string, ToggleCheckboxComponent> = new Map();
  private showAll: boolean = false;
  private authors: Author[] = [];
  private selectedAuthors: string[] = [];
  private onChange: AuthorFilterChangeHandler | null = null;
  private showMoreBtn: HTMLButtonElement | null = null;

  constructor(
    authors: Author[],
    selectedAuthors: string[],
    onChange: AuthorFilterChangeHandler
  ) {
    super({ tag: 'div', className: ['catalog-author-filter'] });
    this.authors = authors;
    this.selectedAuthors = selectedAuthors;
    this.onChange = onChange;
    this.render();
  }

  public updateAuthors(
    authors: Author[],
    selectedAuthors: string[],
    onChange: AuthorFilterChangeHandler
  ): void {
    this.authors = authors;
    this.selectedAuthors = selectedAuthors;
    this.onChange = onChange;
    this.showAll = false;
    this.render();
  }

  private render(): void {
    this.getNode().innerHTML = '';
    this.checkboxes.clear();

    const title = new BaseComponent({
      tag: 'h3',
      className: ['catalog-filter-title'],
      content: 'Authors:',
    });
    this.getNode().append(title.getNode());

    const authorsToShow = this.showAll
      ? this.authors
      : this.authors.slice(0, MAX_VISIBLE_AUTHORS);

    authorsToShow.forEach((author) => {
      const checkbox = new ToggleCheckboxComponent(this.getNode(), author, () =>
        this.emitChange()
      );
      if (this.selectedAuthors.includes(author)) {
        checkbox.setChecked(true);
      }
      this.checkboxes.set(author, checkbox);
      this.getNode().append(checkbox.getNode());
    });

    if (this.authors.length > MAX_VISIBLE_AUTHORS) {
      this.showMoreBtn = new BaseComponent<'button'>({
        tag: 'button',
        className: ['catalog-author-show-more-btn'],
        content: this.showAll ? 'Hide' : 'Show more',
      }).getNode();
      this.showMoreBtn.type = 'button';
      this.showMoreBtn.addEventListener('click', () => {
        this.showAll = !this.showAll;
        this.render();
      });
      this.getNode().append(this.showMoreBtn);
    }
  }

  private emitChange(): void {
    if (!this.onChange) return;
    const selected: string[] = [];
    for (const [author, checkbox] of this.checkboxes.entries()) {
      if (checkbox.isChecked()) selected.push(author);
    }
    this.onChange(selected);
  }
}

import BaseComponent from '../../shared/base-component';

export type SearchHandler = (query: string) => void;

export default class SearchView extends BaseComponent<'div'> {
  private input: HTMLInputElement;

  constructor(onSearch: SearchHandler) {
    super({ tag: 'div', className: ['catalog-search-view'] });

    this.input = document.createElement('input');
    this.input.type = 'search';
    this.input.placeholder = 'Сatalog search...';
    this.input.className = 'catalog-search-input';

    this.input.addEventListener('input', () => {
      onSearch(this.input.value.trim());
    });

    this.getNode().append(this.input);
  }

  public setValue(value: string): void {
    this.input.value = value;
  }
}

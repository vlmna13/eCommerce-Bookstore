import BaseComponent from '../../shared/base-component';
import AuthorFilterView from './author-filter.view';
import type { Author } from './author-filter.view';
import type { AuthorFilterChangeHandler } from './author-filter.view';
import DiscountFilterView from './discount-filter.view';
import type { DiscountFilterChangeHandler } from './discount-filter.view';
import SortToggleView from './sort.toggle.view';
import type { SortChangeHandler } from './sort.toggle.view';
import SearchView from './search.view';

export type FiltersFormViewParameters = {
  authors: Author[];
  onAuthorChange: AuthorFilterChangeHandler;
  onDiscountChange: DiscountFilterChangeHandler;
  titleSortDirection: 'asc' | 'desc' | null;
  onTitleSortChange: (direction: 'asc' | 'desc' | null) => void;
  priceSortDirection: 'asc' | 'desc' | null;
  onPriceSortChange: (direction: 'asc' | 'desc' | null) => void;
  searchTerm: string;
  onSearchChange: (query: string) => void;
};

export default class FiltersFormView extends BaseComponent<'form'> {
  public authorFilterView?: AuthorFilterView;
  public discountFilterView?: DiscountFilterView;
  public titleSortView?: SortToggleView;
  public priceSortView?: SortToggleView;
  public searchView?: SearchView;

  constructor() {
    super({ tag: 'form', className: ['catalog-filters-form'] });
  }

  public renderAuthorsAndDiscount(
    authors: Author[],
    onAuthorChange: AuthorFilterChangeHandler,
    onDiscountChange: DiscountFilterChangeHandler,
    titleSortDirection: 'asc' | 'desc' | null,
    onTitleSortChange: SortChangeHandler,
    priceSortDirection: 'asc' | 'desc' | null,
    onPriceSortChange: SortChangeHandler,
    searchTerm: string,
    onSearchChange: (query: string) => void
  ): void {
    if (this.authorFilterView) {
      this.authorFilterView.updateAuthors(authors, onAuthorChange);
    } else {
      this.authorFilterView = new AuthorFilterView(authors, onAuthorChange);
      this.getNode().append(this.authorFilterView.getNode());
    }

    if (this.discountFilterView) {
      this.discountFilterView.updateHandler(onDiscountChange);
    } else {
      this.discountFilterView = new DiscountFilterView(onDiscountChange);
      this.getNode().append(this.discountFilterView.getNode());
    }

    if (!this.titleSortView) {
      this.titleSortView = new SortToggleView(' title', onTitleSortChange);
      this.getNode().append(this.titleSortView.getNode());
    }
    this.titleSortView.setValue(titleSortDirection);

    if (!this.priceSortView) {
      this.priceSortView = new SortToggleView(' price', onPriceSortChange);
      this.getNode().append(this.priceSortView.getNode());
    }
    this.priceSortView.setValue(priceSortDirection);

    if (!this.searchView) {
      this.searchView = new SearchView(onSearchChange);
      this.getNode().prepend(this.searchView.getNode());
    }
    this.searchView.setValue(searchTerm);
  }

  public clear(): void {
    this.hide();
  }

  public show(): void {
    this.getNode().classList.add('visible');
  }

  public hide(): void {
    this.getNode().classList.remove('visible');
  }
}

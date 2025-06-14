import BaseComponent from '../../shared/base-component';
import AuthorFilterView from './author-filter.view';
import type { Author } from './author-filter.view';
import DiscountFilterView from './discount-filter.view';
import SortToggleView from './sort.toggle.view';
import SearchView from './search.view';
import PriceFilterView from './price-filter.view';

export type FiltersFormViewParameters = {
  authors: Author[];
  selectedAuthors: string[];
  onAuthorChange: (selected: string[]) => void;
  onDiscountChange: (checked: boolean) => void;
  titleSortDirection: 'asc' | 'desc' | null;
  onTitleSortChange: (direction: 'asc' | 'desc' | null) => void;
  priceSortDirection: 'asc' | 'desc' | null;
  onPriceSortChange: (direction: 'asc' | 'desc' | null) => void;
  searchTerm: string;
  onSearchChange: (query: string) => void;
  minPrice?: number;
  maxPrice?: number;
  onPriceChange: (min: number | undefined, max: number | undefined) => void;
};

export default class FiltersFormView extends BaseComponent<'form'> {
  public authorFilterView?: AuthorFilterView | null = null;
  public discountFilterView?: DiscountFilterView;
  public titleSortView?: SortToggleView;
  public priceSortView?: SortToggleView;
  public searchView?: SearchView;
  public priceFilterView?: PriceFilterView;

  constructor() {
    super({ tag: 'form', className: ['catalog-filters-form'] });
    this.getNode().addEventListener('submit', (event) => {
      event.preventDefault();
    });
  }

  public renderAuthorsAndDiscount(
    authors: Author[],
    selectedAuthors: string[],
    onAuthorChange: (selected: string[]) => void,
    onDiscountChange: (checked: boolean) => void,
    titleSortDirection: 'asc' | 'desc' | null,
    onTitleSortChange: (direction: 'asc' | 'desc' | null) => void,
    priceSortDirection: 'asc' | 'desc' | null,
    onPriceSortChange: (direction: 'asc' | 'desc' | null) => void,
    searchTerm: string,
    onSearchChange: (query: string) => void,
    minPrice?: number,
    maxPrice?: number,
    onPriceChange?: (min: number | undefined, max: number | undefined) => void
  ): void {
    if (this.authorFilterView) {
      this.authorFilterView.updateAuthors(
        authors,
        selectedAuthors,
        onAuthorChange
      );
    } else {
      this.authorFilterView = new AuthorFilterView(
        authors,
        selectedAuthors,
        onAuthorChange
      );
      this.getNode().append(this.authorFilterView.getNode());
    }

    if (!this.priceFilterView && onPriceChange) {
      this.priceFilterView = new PriceFilterView(onPriceChange);
      this.getNode().append(this.priceFilterView.getNode());
    }
    if (this.priceFilterView) {
      this.priceFilterView.setValues(minPrice, maxPrice);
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

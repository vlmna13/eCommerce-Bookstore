import type { CatalogFilterState } from '../../service/catalog-page/filter.service';
import type CatalogView from '../../view/catalog/catalog.view';

export default class FiltersController {
  private filterState: CatalogFilterState;
  private onChange: () => void;
  private titleSortDirection: 'asc' | 'desc' | null = null;
  private priceSortDirection: 'asc' | 'desc' | null = null;
  private searchTerm: string = '';

  constructor(filterState: CatalogFilterState, onChange: () => void) {
    this.filterState = filterState;
    this.onChange = onChange;
  }

  public render(authors: string[], catalogView: CatalogView): void {
    catalogView.setFiltersForm({
      authors,
      onAuthorChange: (authors): void => {
        this.filterState.authors = authors;
        this.onChange();
      },
      onDiscountChange: (checked): void => {
        this.filterState.onlyDiscounted = checked;
        this.onChange();
      },
      titleSortDirection: this.titleSortDirection,
      onTitleSortChange: (direction) => {
        this.titleSortDirection = direction;
        this.filterState.titleSortDirection = direction;
        this.onChange();
      },
      priceSortDirection: this.priceSortDirection,
      onPriceSortChange: (direction) => {
        this.priceSortDirection = direction;
        this.filterState.priceSortDirection = direction;
        this.onChange();
      },
      searchTerm: this.searchTerm,
      onSearchChange: (query: string) => {
        this.searchTerm = query;
        this.filterState.searchTerm = query;
        this.onChange();
      },
      minPrice: this.filterState.minPrice,
      maxPrice: this.filterState.maxPrice,
      onPriceChange: (min, max) => {
        this.filterState.minPrice = min;
        this.filterState.maxPrice = max;
        this.onChange();
      },
    });
  }

  public clear(catalogView: CatalogView): void {
    this.filterState.authors = [];
    this.filterState.onlyDiscounted = false;
    this.filterState.titleSortDirection = null;
    this.filterState.priceSortDirection = null;
    catalogView.clearFiltersForm();
  }
}

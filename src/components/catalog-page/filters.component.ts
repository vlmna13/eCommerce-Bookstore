import type { CatalogFilterState } from '../../service/catalog-page/filter.service';
import type { Author } from '../../view/catalog/author-filter.view';
import type CatalogView from '../../view/catalog/catalog.view';

export default class FiltersController {
  private filterState: CatalogFilterState;
  private onChange: () => void;

  constructor(filterState: CatalogFilterState, onChange: () => void) {
    this.filterState = filterState;
    this.onChange = onChange;
  }

  public render(
    authors: Author[],
    selectedAuthors: string[],
    catalogView: CatalogView
  ): void {
    catalogView.setFiltersForm({
      authors,
      selectedAuthors,
      onAuthorChange: (selected: string[]) => {
        this.filterState.authors = selected;
        this.onChange();
      },
      onDiscountChange: (checked: boolean) => {
        this.filterState.onlyDiscounted = checked;
        this.onChange();
      },
      titleSortDirection: this.filterState.titleSortDirection ?? null,
      onTitleSortChange: (direction) => {
        this.filterState.titleSortDirection = direction;
        this.onChange();
      },
      priceSortDirection: this.filterState.priceSortDirection ?? null,
      onPriceSortChange: (direction) => {
        this.filterState.priceSortDirection = direction;
        this.onChange();
      },
      searchTerm: this.filterState.searchTerm ?? '',
      onSearchChange: (query: string) => {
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
    this.filterState.searchTerm = '';
    this.filterState.minPrice = undefined;
    this.filterState.maxPrice = undefined;
    catalogView.clearFiltersForm();
  }
}

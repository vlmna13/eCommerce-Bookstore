import type { CatalogFilterState } from '../../service/catalog-page/catalog-filter.service';
import type CatalogView from '../../view/catalog/catalog.view';

export default class FiltersController {
  private filterState: CatalogFilterState;
  private onChange: () => void;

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
    });
  }

  public clear(catalogView: CatalogView): void {
    this.filterState.authors = [];
    this.filterState.onlyDiscounted = false;
    catalogView.clearFiltersForm();
  }
}

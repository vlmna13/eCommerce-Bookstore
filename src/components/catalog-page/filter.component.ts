import type { CatalogFilterState } from '../../service/catalog-page/catalog-filter.service';
import type FiltersFormView from '../../view/catalog/filters-form.view';

export default class CatalogFiltersManager {
  public filterState: CatalogFilterState = {};
  public filtersFormView?: FiltersFormView;

  public reset(): void {
    this.filterState = {};
    this.filtersFormView = undefined;
  }
}

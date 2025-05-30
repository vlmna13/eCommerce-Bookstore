import BaseComponent from '../../shared/base-component';
import AuthorFilterView, {
  type Author,
  type AuthorFilterChangeHandler,
} from './author-filter.view';
import DiscountFilterView, {
  type DiscountFilterChangeHandler,
} from './discount-filter.view';
import './style.css';
export type FiltersFormViewParameters = {
  authors: Author[];
  onAuthorChange: AuthorFilterChangeHandler;
  onDiscountChange: DiscountFilterChangeHandler;
};

export default class FiltersFormView extends BaseComponent<'form'> {
  public authorFilterView: AuthorFilterView;
  public discountFilterView: DiscountFilterView;

  constructor(parameters: FiltersFormViewParameters) {
    super({ tag: 'form', className: ['filters-form'] });

    this.authorFilterView = new AuthorFilterView(
      parameters.authors,
      parameters.onAuthorChange
    );
    this.discountFilterView = new DiscountFilterView(
      parameters.onDiscountChange
    );

    this.getNode().append(this.authorFilterView.getNode());
    this.getNode().append(this.discountFilterView.getNode());
  }
}

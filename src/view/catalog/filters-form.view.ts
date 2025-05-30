import BaseComponent from '../../shared/base-component';
import AuthorFilterView from './author-filter.view';
import type { Author } from './author-filter.view';
import type { AuthorFilterChangeHandler } from './author-filter.view';
import DiscountFilterView from './discount-filter.view';
import type { DiscountFilterChangeHandler } from './discount-filter.view';

// export type FiltersFormViewParameters = {
//   authors: Author[];
//   onAuthorChange: AuthorFilterChangeHandler;
//   onDiscountChange: DiscountFilterChangeHandler;
// };

// export default class FiltersFormView extends BaseComponent<'form'> {
//   public authorFilterView: AuthorFilterView;
//   public discountFilterView: DiscountFilterView;

//   constructor(parameters: FiltersFormViewParameters) {
//     super({ tag: 'form', className: ['filters-form'] });

//     this.authorFilterView = new AuthorFilterView(parameters.authors, parameters.onAuthorChange);
//     this.discountFilterView = new DiscountFilterView(parameters.onDiscountChange);

//     this.getNode().append(this.authorFilterView.getNode());
//     this.getNode().append(this.discountFilterView.getNode());
//   }
//   public update(
//   authors: Author[],
//   onAuthorChange: AuthorFilterChangeHandler,
//   onDiscountChange: DiscountFilterChangeHandler
// ): void {
//   this.authorFilterView.updateAuthors(authors, onAuthorChange);
//   this.discountFilterView.updateHandler(onDiscountChange);
// }
// }

export type FiltersFormViewParameters = {
  authors: Author[];
  onAuthorChange: AuthorFilterChangeHandler;
  onDiscountChange: DiscountFilterChangeHandler;
};

export default class FiltersFormView extends BaseComponent<'form'> {
  public authorFilterView?: AuthorFilterView;
  public discountFilterView?: DiscountFilterView;

  constructor() {
    super({ tag: 'form', className: ['filters-form'] });
  }

  public renderAuthorsAndDiscount(
    authors: Author[],
    onAuthorChange: AuthorFilterChangeHandler,
    onDiscountChange: DiscountFilterChangeHandler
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

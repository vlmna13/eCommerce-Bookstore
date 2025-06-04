import BaseComponent from '../../shared/base-component';
import { ProductTitleView } from './product-title.view';
import { ProductDescriptionView } from './product-description.view';
import { ProductPriceView } from './product-price.view';
import './product-page.css';
import type { ProductData } from '../../components/product-detailed/product-detailed-data.component';
import { ProductNumberPagesView } from './product-number-pages.view';
import { ProductAuthorView } from './product-author.view';
import { ProductYearView } from './product-year.view';
import './product-page.css';
import { BackButtonView } from './product-back-button.view';
import { ButtonContainerView } from './product-container-button.view';

export default class ProductDetailedView extends BaseComponent<'div'> {
  private titleView: ProductTitleView;
  private authorView: ProductAuthorView;
  private yearView: ProductYearView;
  private numberPagesView: ProductNumberPagesView;
  private descriptionView: ProductDescriptionView;
  private priceView: ProductPriceView;
  private buttonView: BackButtonView;
  private buttonContainerView: ButtonContainerView;

  constructor(productData: ProductData) {
    super({
      tag: 'div',
      className: ['detailed-product'],
    });
    this.titleView = new ProductTitleView(productData.title);
    this.authorView = new ProductAuthorView(productData.author);
    this.yearView = new ProductYearView(productData.year);
    this.numberPagesView = new ProductNumberPagesView(productData.numberPages);
    this.descriptionView = new ProductDescriptionView(productData.description);
    this.priceView = new ProductPriceView(
      productData.price ?? 0,
      productData.discountPrice ?? 0
    );
    this.buttonContainerView = new ButtonContainerView(productData.productId);
    this.buttonView = new BackButtonView();
    this.buttonView.handleButtonClick();
    this.render();
  }

  private render(): void {
    this.getNode().append(
      this.titleView.getNode(),
      this.authorView.getNode(),
      this.yearView.getNode(),
      this.numberPagesView.getNode(),
      this.descriptionView.getNode(),
      this.priceView.getNode(),
      this.buttonContainerView.getNode(),
      this.buttonView.getNode()
    );
  }
}

import BaseComponent from '../../shared/base-component';
import { ProductTitleView } from './product-title.view';
import { ProductDescriptionView } from './product-description.view';
import { ProductPriceView } from './product-price.view';
import './product-page.css';
import DetailedProductDataComponent from '../../components/product-detailed/product-detailed-data.component';
import { ProductNumberPagesView } from './product-number-pages.view';
import { ProductAuthorView } from './product-author.view';
import { ProductYearView } from './product-year.view';

export default class ProductDetailedView extends BaseComponent<'div'> {
  private titleView: ProductTitleView;
  private authorView: ProductAuthorView;
  private yearView: ProductYearView;
  private numberPagesView: ProductNumberPagesView;
  private descriptionView: ProductDescriptionView;
  private priceView: ProductPriceView;

  constructor() {
    super({
      tag: 'div',
      className: ['detailed-product'],
    });

    this.titleView = new ProductTitleView(
      DetailedProductDataComponent.getProductData().title
    );
    this.authorView = new ProductAuthorView(
      DetailedProductDataComponent.getProductData().author
    );
    this.yearView = new ProductYearView(
      DetailedProductDataComponent.getProductData().year
    );
    this.numberPagesView = new ProductNumberPagesView(
      DetailedProductDataComponent.getProductData().numberPages
    );
    this.descriptionView = new ProductDescriptionView(
      DetailedProductDataComponent.getProductData().description
    );
    this.priceView = new ProductPriceView(
      DetailedProductDataComponent.getProductData().price,
      DetailedProductDataComponent.getProductData().discountPrice
    );

    this.render();
  }

  private render(): void {
    this.getNode().append(
      this.titleView.getNode(),
      this.authorView.getNode(),
      this.yearView.getNode(),
      this.numberPagesView.getNode(),
      this.descriptionView.getNode(),
      this.priceView.getNode()
    );
  }
}

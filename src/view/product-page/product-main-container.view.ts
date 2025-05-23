import BaseComponent from '../../shared/base-component';
import { ProductImageView } from './product-image.view';
import './product-page.css';
import DetailedProductDataComponent from '../../components/product-detailed/product-detailed-data.component';
import ProductDetailedView from './product-detailed.view';

export default class ProductMainView extends BaseComponent<'main'> {
  private detailedView: ProductDetailedView;

  private imageView: ProductImageView;

  constructor() {
    super({
      tag: 'main',
      className: ['detailed-product-main'],
    });

    this.detailedView = new ProductDetailedView();

    this.imageView = new ProductImageView(
      DetailedProductDataComponent.getProductData().images
    );

    this.render();
  }

  private render(): void {
    this.getNode().append(
      this.imageView.getNode(),
      this.detailedView.getNode()
    );
  }
}

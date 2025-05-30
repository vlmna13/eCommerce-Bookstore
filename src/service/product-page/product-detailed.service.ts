import BaseComponent from '../../shared/base-component';
import { ProductImageView } from '../../view/product-page/product-image.view';
import DetailedProductDataComponent from '../../components/product-detailed/product-detailed-data.component';
import ProductDetailedView from '../../view/product-page/product-detailed.view';
import ProductImageService from './product-image.service';

export default class ProductDetailedService extends BaseComponent<'main'> {
  private detailedView: ProductDetailedView | undefined;
  private imageView: ProductImageView | undefined;
  private imageService: ProductImageService | undefined;

  constructor() {
    super({
      tag: 'main',
      className: ['detailed-product-main'],
    });

    this.initialize().catch((error) => {
      console.error('Error during initialization:', error);
    });
    this.imageService = new ProductImageService();
    this.render();
  }

  private async initialize(): Promise<void> {
    const productId = '3c3df175-2f64-4f6f-aaaa-38d886881b47';
    const productData =
      await DetailedProductDataComponent.getProduct(productId);

    if (productData) {
      this.imageView = new ProductImageView(productData.images, (imageSource) =>
        ProductImageService.handleImageClick(imageSource, productData.images)
      );
      this.detailedView = new ProductDetailedView(productData);
      this.render();
    } else {
      console.error('Failed to fetch product data.');
    }
  }

  private render(): void {
    if (this.imageView) this.getNode().append(this.imageView.getNode());
    if (this.detailedView) this.getNode().append(this.detailedView.getNode());
  }
}

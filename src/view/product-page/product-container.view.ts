import BaseComponent from '../../shared/base-component';
import { ProductTitleView } from './product-title.view';
import { ProductDescriptionView } from './product-description.view';
import { ProductImageView } from './product-image.view';
import { ProductPriceView } from './product-price.view';
import './product-page.css';

export default class ProductContainerView extends BaseComponent<'main'> {
  private titleView: ProductTitleView;
  private descriptionView: ProductDescriptionView;
  private imageView: ProductImageView;
  private priceView: ProductPriceView;

  constructor() {
    super({
      tag: 'main',
      className: ['detailed-product-page'],
    });
    const product = {
      title: 'Awesome Product',
      description: 'This is an awesome product with great features.',
      images: [
        'https://static.tildacdn.com/tild6561-6161-4231-b134-366564376266/Depositphotos_178305.jpg',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWwu8j5AtJcxYh88XoZm1_HtSLP_29-CbtQg&s',
      ],
      price: 100,
      discountPrice: 80,
    };

    this.titleView = new ProductTitleView(product.title);
    this.descriptionView = new ProductDescriptionView(product.description);
    this.imageView = new ProductImageView(product.images);
    this.priceView = new ProductPriceView(product.price, product.discountPrice);

    this.render();
  }

  private render(): void {
    this.getNode().append(
      this.titleView.getNode(),
      this.descriptionView.getNode(),
      this.imageView.getNode(),
      this.priceView.getNode()
    );
  }
}

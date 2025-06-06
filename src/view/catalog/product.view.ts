import type { ProductProjection } from '@commercetools/platform-sdk';
import BaseComponent from '../../shared/base-component';
import './catalog-style.css';

import ProductService from '../../service/catalog-page/product.service';
import { AddButtonView } from '../product-page/product-add-button.view';
import { AddButtonService } from '../../service/product-page/add-button.service';

export default class ProductView extends BaseComponent<'div'> {
  private productKey: string | undefined = '';

  constructor(product: ProductProjection) {
    super({
      tag: 'div',
      className: ['catalog-product-wrapper'],
    });
    this.productKey = product.key;
    if (this.productKey)
      ProductService.handleProductClick(this, this.productKey);
    const isRecommended = product.masterVariant.attributes?.some(
      (attribute) => attribute.name === 'recomended'
    );
    if (isRecommended) {
      const stamp = new BaseComponent({
        tag: 'div',
        className: ['catalog-recommended-stamp'],
        content: 'RECOMMENDED',
      });
      this.getNode().style.position = 'relative';
      this.getNode().append(stamp.getNode());
    }

    this.render(product);
  }

  public static createImage(product: ProductProjection): HTMLElement {
    const imageUrl = product.masterVariant.images?.[0]?.url ?? '';
    const img = new BaseComponent<'img'>({
      tag: 'img',
      className: ['catalog-product-image'],
    });
    img.getNode().src = imageUrl;
    img.getNode().alt = product.name['en-US'] ?? 'Book cover';
    return img.getNode();
  }

  public static createTitle(product: ProductProjection): HTMLElement {
    return new BaseComponent<'h3'>({
      tag: 'h3',
      className: ['catalog-product-title'],
      content: product.name['en-US'] ?? '',
    }).getNode();
  }

  public static createAuthor(product: ProductProjection): HTMLElement {
    let author = '';
    const authorAttribute = product.masterVariant.attributes?.find(
      (attribute) => attribute.name === 'author'
    );
    if (authorAttribute && typeof authorAttribute.value === 'string') {
      author = authorAttribute.value;
    }
    return new BaseComponent<'div'>({
      tag: 'div',
      className: ['catalog-product-author'],
      content: author ? `by ${author}` : '',
    }).getNode();
  }

  public static createDescription(product: ProductProjection): HTMLElement {
    return new BaseComponent<'p'>({
      tag: 'p',
      className: ['catalog-product-description'],
      content: product.description?.['en-US'] ?? '',
    }).getNode();
  }

  public static createPrice(product: ProductProjection): HTMLElement {
    const priceObject = product.masterVariant.prices?.[0];
    const priceElement = new BaseComponent<'div'>({
      tag: 'div',
      className: ['catalog-product-price'],
    });

    if (!priceObject) {
      priceElement.getNode().textContent = 'Not available';
      return priceElement.getNode();
    }

    const price = ProductView.formatPrice(
      priceObject.value.centAmount,
      priceObject.value.currencyCode
    );

    if (priceObject.discounted) {
      const discounted = ProductView.formatPrice(
        priceObject.discounted.value.centAmount,
        priceObject.discounted.value.currencyCode
      );
      priceElement
        .getNode()
        .append(
          ProductView.createOldPrice(price),
          ProductView.createDiscountedPrice(discounted)
        );
    } else {
      priceElement.getNode().append(ProductView.createPriceValue(price));
    }

    return priceElement.getNode();
  }

  private static formatPrice(amount: number, currency: string): string {
    if (currency === 'USD') {
      return `${(amount / 100).toFixed(2)} $`;
    }
    return `${(amount / 100).toFixed(2)} ${currency}`;
  }

  private static createOldPrice(price: string): HTMLElement {
    return new BaseComponent<'span'>({
      tag: 'span',
      className: ['catalog-old-price'],
      content: price,
    }).getNode();
  }

  private static createDiscountedPrice(price: string): HTMLElement {
    return new BaseComponent<'span'>({
      tag: 'span',
      className: ['catalog-discounted-price'],
      content: price,
    }).getNode();
  }

  private static createPriceValue(price: string): HTMLElement {
    return new BaseComponent<'span'>({
      tag: 'span',
      className: ['catalog-product-price-value'],
      content: price,
    }).getNode();
  }

  private render(product: ProductProjection): void {
    const addButton = new AddButtonView(product.id);
    new AddButtonService(addButton);
    this.getNode().append(
      ProductView.createImage(product),
      ProductView.createTitle(product),
      ProductView.createAuthor(product),
      ProductView.createDescription(product),
      ProductView.createPrice(product),
      addButton.getNode()
    );
  }
}

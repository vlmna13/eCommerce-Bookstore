import type { ProductProjection } from '@commercetools/platform-sdk';
import BaseComponent from '../../shared/base-component';
import './style.css';

export default class ProductView extends BaseComponent<'div'> {
  private productId: string = '';

  constructor(product: ProductProjection) {
    super({
      tag: 'div',
      className: ['product-wrapper'],
    });
    this.productId = product.id;
    this.render(product);
  }

  public static createImage(product: ProductProjection): HTMLElement {
    const imageUrl = product.masterVariant.images?.[0]?.url ?? '';
    const img = new BaseComponent<'img'>({
      tag: 'img',
      className: ['product-image'],
    });
    img.getNode().src = imageUrl;
    img.getNode().alt = product.name['en-US'] ?? 'Book cover';
    return img.getNode();
  }

  public static createTitle(product: ProductProjection): HTMLElement {
    return new BaseComponent<'h3'>({
      tag: 'h3',
      className: ['product-title'],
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
      className: ['product-author'],
      content: author ? `by ${author}` : '',
    }).getNode();
  }

  public static createDescription(product: ProductProjection): HTMLElement {
    return new BaseComponent<'p'>({
      tag: 'p',
      className: ['product-description'],
      content: product.description?.['en-US'] ?? '',
    }).getNode();
  }

  public static createPrice(product: ProductProjection): HTMLElement {
    console.log('Creating price for product:', product);
    // ищем цену только в masterVariant
    const priceObject = product.masterVariant.prices?.[0];
    let price = '';
    let discounted = '';
    if (priceObject) {
      const centAmount = priceObject.value.centAmount / 100;
      price = `${centAmount} ${priceObject.value.currencyCode}`;
      if (priceObject.discounted) {
        const discountAmount = priceObject.discounted.value.centAmount / 100;
        discounted = `${discountAmount} ${priceObject.discounted.value.currencyCode}`;
      }
    }
    const priceElement = new BaseComponent<'div'>({
      tag: 'div',
      className: ['product-price'],
    });

    if (!price) {
      priceElement.getNode().textContent = 'Нет в наличии';
      return priceElement.getNode();
    }

    if (priceObject && priceObject.discounted) {
      const oldPrice = new BaseComponent<'span'>({
        tag: 'span',
        className: ['old-price'],
        content: price,
      });
      const discountedPrice = new BaseComponent<'span'>({
        tag: 'span',
        className: ['discounted-price'],
        content: discounted,
      });
      priceElement
        .getNode()
        .append(oldPrice.getNode(), discountedPrice.getNode());
    } else {
      const priceSpan = new BaseComponent<'span'>({
        tag: 'span',
        className: ['product-price-value'],
        content: price,
      });
      priceElement.getNode().append(priceSpan.getNode());
    }
    return priceElement.getNode();
  }

  private render(product: ProductProjection): void {
    this.getNode().append(
      ProductView.createImage(product),
      ProductView.createTitle(product),
      ProductView.createAuthor(product),
      ProductView.createDescription(product),
      ProductView.createPrice(product)
    );
  }
}

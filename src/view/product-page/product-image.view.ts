import BaseComponent from '../../shared/base-component';

export class ProductImageView extends BaseComponent<'div'> {
  constructor(images: string[]) {
    super({
      tag: 'div',
      className: ['product-images'],
    });

    images.forEach((imageSource) => {
      const image = new BaseComponent<'img'>({
        tag: 'img',
        className: ['product-image'],
      });
      image.getNode().src = imageSource;
      this.getNode().append(image.getNode());
    });
  }
}

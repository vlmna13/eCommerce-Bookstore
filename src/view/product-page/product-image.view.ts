import BaseComponent from '../../shared/base-component';
import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';
import 'swiper/swiper-bundle.css';
export class ProductImageView extends BaseComponent<'div'> {
  private swiperWrapper: BaseComponent<'div'>;
  private prevButton: BaseComponent<'div'>;
  private nextButton: BaseComponent<'div'>;
  constructor(images: string[], onImageClick: (imageSource: string) => void) {
    super({
      tag: 'div',
      className: ['swiper'],
    });

    this.swiperWrapper = new BaseComponent<'div'>({
      tag: 'div',
      className: ['swiper-wrapper'],
      parentNode: this.getNode(),
    });

    images.forEach((imageSource) => {
      const slide = new BaseComponent<'div'>({
        tag: 'div',
        className: ['swiper-slide'],
        parentNode: this.swiperWrapper.getNode(),
      });

      const image = new BaseComponent<'img'>({
        tag: 'img',
        className: ['product-image'],
        parentNode: slide.getNode(),
        event: {
          type: 'click',
          callback: (): void => {
            onImageClick(imageSource);
          },
        },
      });
      image.getNode().src = imageSource;
    });

    this.prevButton = new BaseComponent<'div'>({
      tag: 'div',
      className: ['swiper-button-prev'],
      parentNode: this.getNode(),
    });

    this.nextButton = new BaseComponent<'div'>({
      tag: 'div',
      className: ['swiper-button-next'],
      parentNode: this.getNode(),
    });
    this.initializeSwiper();
  }
  private initializeSwiper(): void {
    new Swiper(this.getNode(), {
      modules: [Navigation],
      navigation: {
        nextEl: this.nextButton.getNode(),
        prevEl: this.prevButton.getNode(),
      },
    });
  }
}

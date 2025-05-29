import BaseComponent from '../../../shared/base-component';
import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';
import 'swiper/swiper-bundle.css';
import ProductBtnModalView from './product-btn-modal.view';

export default class ProductModalView extends BaseComponent<'div'> {
  private swiperWrapper: BaseComponent<'div'>;
  private prevButton: BaseComponent<'div'>;
  private nextButton: BaseComponent<'div'>;
  private closeButton: ProductBtnModalView;
  constructor(currentImage: string, images: string[]) {
    super({
      tag: 'div',
      className: ['swiper'],
    });

    this.swiperWrapper = new BaseComponent<'div'>({
      tag: 'div',
      className: ['swiper-wrapper'],
      parentNode: this.getNode(),
    });

    this.closeButton = new ProductBtnModalView();
    this.getNode().append(this.closeButton.getNode());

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
    const initialSlideIndex = images.indexOf(currentImage);
    this.initializeSwiper(initialSlideIndex);
  }

  private initializeSwiper(initialSlideIndex: number): void {
    new Swiper(this.getNode(), {
      modules: [Navigation],
      navigation: {
        nextEl: this.nextButton.getNode(),
        prevEl: this.prevButton.getNode(),
      },
      initialSlide: initialSlideIndex,
    });
  }
}

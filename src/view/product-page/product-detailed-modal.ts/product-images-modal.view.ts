import BaseComponent from '../../../shared/base-component';
import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';
import 'swiper/swiper-bundle.css';
import ProductBtnModalView from './product-btn-modal.view';

export default class ProductModalView extends BaseComponent<'div'> {
  private swiperWrapper: BaseComponent<'div'> | undefined;
  private prevButton: BaseComponent<'div'> | undefined;
  private nextButton: BaseComponent<'div'> | undefined;
  private closeButton: ProductBtnModalView;
  private overlay: BaseComponent<'div'>;
  constructor(currentImage: string, images: string[]) {
    super({
      tag: 'div',
      className: ['swiper', 'modal'],
    });

    this.overlay = new BaseComponent<'div'>({
      tag: 'div',
      className: ['modal-overlay'],
    });

    this.closeButton = new ProductBtnModalView();
    this.getNode().append(this.closeButton.getNode());
    this.closeButton.getNode().addEventListener('click', () => {
      this.closeModal();
    });

    if (images.length > 1) {
      this.swiperWrapper = new BaseComponent<'div'>({
        tag: 'div',
        className: ['swiper-wrapper'],
        parentNode: this.getNode(),
      });

      images.forEach((imageSource) => {
        const slide = new BaseComponent<'div'>({
          tag: 'div',
          className: ['swiper-slide'],
          parentNode: this.swiperWrapper?.getNode(),
        });

        const image = new BaseComponent<'img'>({
          tag: 'img',
          className: ['product-image', 'modal-image'],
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
    } else {
      const image = new BaseComponent<'img'>({
        tag: 'img',
        className: ['product-image', 'modal-image'],
        parentNode: this.getNode(),
      });
      image.getNode().src = images[0];
    }
  }

  public showModal(): void {
    document.body.append(this.overlay.getNode());
    document.body.append(this.getNode());
    document.body.classList.add('no-scroll');
  }

  public closeModal(): void {
    this.overlay.destroy();
    this.destroy();
    document.body.classList.remove('no-scroll');
  }

  private initializeSwiper(initialSlideIndex: number): void {
    if (this.prevButton && this.nextButton) {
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
}

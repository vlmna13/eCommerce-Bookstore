import ProductModalView from '../../view/product-page/product-detailed-modal.ts/product-images-modal.view';

export default class ProductImageService {
  public static handleImageClick(imageSource: string, images: string[]): void {
    console.log('show modal', imageSource);
    const modal = new ProductModalView(imageSource, images);
    modal.showModal();
  }
}

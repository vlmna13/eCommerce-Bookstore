import type { AddButtonView } from '../../view/product-page/product-add-button.view';
import {
  addProductToCart,
  isProductInCart,
} from '../../shared/commerce-tools/product-methods';

export class AddButtonService {
  constructor(button: AddButtonView) {
    const buttonNode = button.getNode();
    void AddButtonService.initializeButtonState(button);
    buttonNode.addEventListener('click', (event) => {
      event.stopPropagation();
      console.log(
        'Add to Cart button clicked for product:',
        button.getProductId()
      );
      void AddButtonService.handleButtonClick(button);
    });
  }

  private static async handleButtonClick(button: AddButtonView): Promise<void> {
    try {
      await addProductToCart(button.getProductId(), 1);
      button.disable();
    } catch (error) {
      if (error instanceof Error) {
        console.log('Product is already in the cart.');
      }
    }
  }

  private static async initializeButtonState(
    button: AddButtonView
  ): Promise<void> {
    try {
      const productId = button.getProductId();
      const isInCart = await isProductInCart(productId);

      if (isInCart) {
        button.disable();
      } else {
        button.enable();
      }
    } catch (error) {
      console.error('Error initializing button state:', error);
    }
  }
}

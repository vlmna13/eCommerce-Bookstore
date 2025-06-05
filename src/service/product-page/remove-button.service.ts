import {
  isProductInCart,
  removeProductFromCart,
} from '../../shared/commerce-tools/product-methods';
import type { AddButtonView } from '../../view/product-page/product-add-button.view';
import type { RemoveButtonView } from '../../view/product-page/product-remove-button.view';

export class RemoveButtonService {
  private addButton?: AddButtonView;
  constructor(removeButton: RemoveButtonView, addButton?: AddButtonView) {
    this.addButton = addButton;
    const buttonNode = removeButton.getNode();
    void RemoveButtonService.initializeButtonState(
      removeButton,
      this.addButton
    );
    buttonNode.addEventListener('click', (event) => {
      event.stopPropagation();
      void RemoveButtonService.handleButtonClick(removeButton, this.addButton);
    });
  }

  private static async handleButtonClick(
    removeButton: RemoveButtonView,
    addButton?: AddButtonView
  ): Promise<void> {
    try {
      await removeProductFromCart(removeButton.getProductId());
      removeButton.disable();
      addButton?.enable();
    } catch (error) {
      if (error instanceof Error) {
        console.log('Product not found in the cart.');
      }
    }
  }

  private static async initializeButtonState(
    removeButton: RemoveButtonView,
    addButton?: AddButtonView
  ): Promise<void> {
    try {
      const productId = removeButton.getProductId();
      const isInCart = await isProductInCart(productId);

      if (isInCart) {
        removeButton.enable();
        addButton?.disable();
      } else {
        removeButton.disable();
        addButton?.enable();
      }
    } catch (error) {
      console.error('Error initializing button state:', error);
    }
  }
}

import type { AddButtonView } from '../../view/product-page/product-add-button.view';
import {
  addProductToCart,
  isProductInCart,
} from '../../shared/commerce-tools/product-methods';
import type { RemoveButtonView } from '../../view/product-page/product-remove-button.view';

export class AddButtonService {
  private removeButton?: RemoveButtonView;
  constructor(addButton: AddButtonView, removeButton?: RemoveButtonView) {
    this.removeButton = removeButton;
    const buttonNode = addButton.getNode();
    void AddButtonService.initializeButtonState(addButton, this.removeButton);
    buttonNode.addEventListener('click', (event) => {
      event.stopPropagation();
      void AddButtonService.handleButtonClick(addButton, this.removeButton);
    });
  }

  private static async handleButtonClick(
    addButton: AddButtonView,
    removeButton?: RemoveButtonView
  ): Promise<void> {
    try {
      await addProductToCart(addButton.getProductId(), 1);
      addButton.disable();
      removeButton?.enable();
    } catch (error) {
      if (error instanceof Error) {
        console.log('Product is already in the cart.');
      }
    }
  }

  private static async initializeButtonState(
    addButton: AddButtonView,
    removeButton?: RemoveButtonView
  ): Promise<void> {
    try {
      const productId = addButton.getProductId();
      const isInCart = await isProductInCart(productId);

      if (isInCart) {
        addButton.disable();
        removeButton?.enable();
      } else {
        addButton.enable();
        removeButton?.disable();
      }
    } catch (error) {
      console.error('Error initializing button state:', error);
    }
  }
}

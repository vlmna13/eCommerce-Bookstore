import type { AddButtonView } from '../../view/product-page/product-add-button.view';
import { addProductToCart } from '../../shared/commerce-tools/product-methods';

export class AddButtonService {
  constructor(button: AddButtonView) {
    const buttonNode = button.getNode();
    buttonNode.addEventListener('click', () => {
      console.log(
        'Add to Cart button clicked for product:',
        button.getProductId()
      );
      void AddButtonService.handleButtonClick(button);
    });
  }

  private static async handleButtonClick(button: AddButtonView): Promise<void> {
    try {
      const updatedCart = await addProductToCart(button.getProductId(), 1);
      console.log('Product added to cart successfully:', updatedCart);
    } catch (error) {
      if (error instanceof Error) {
        console.error('Error adding product to cart:', error.message);
      }
    }
  }
}

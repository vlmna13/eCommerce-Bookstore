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
      await addProductToCart(button.getProductId(), 1);
    } catch (error) {
      if (error instanceof Error) {
        console.log('Product is already in the cart.');
      }
    }
  }
}

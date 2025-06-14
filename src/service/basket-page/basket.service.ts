import {
  getAnonymousCart,
  getAuthorizedCart,
  changeLineItemQuantity,
  removeProductFromCart,
  deleteCart,
  createAuthorizedCart,
  createAnonymousCart,
} from '../../shared/commerce-tools/product-methods';
import { CartState } from '../../shared/commerce-tools/cart';
import User from '../../shared/commerce-tools/user';
import type { Cart, LineItem } from '@commercetools/platform-sdk';

export const BasketService = {
  async getCart(isAuth: boolean): Promise<Cart | null> {
    return isAuth ? await getAuthorizedCart() : await getAnonymousCart();
  },

  async changeQuantity(item: LineItem, delta: number): Promise<Cart> {
    const newQty = item.quantity + delta;
    return newQty > 0
      ? changeLineItemQuantity(item.id, newQty)
      : removeProductFromCart(item.productId);
  },

  async removeProduct(item: LineItem): Promise<Cart> {
    return removeProductFromCart(item.productId);
  },

  async clearBasket(): Promise<Cart> {
    const cartState = CartState.getInstance();
    const cartId = cartState.getCartId();
    if (cartId) await deleteCart(cartId);
    const newCart = User.getInstance().isAuthenticated()
      ? await createAuthorizedCart()
      : await createAnonymousCart();
    cartState.setCart(newCart);
    return newCart;
  },
};

import type { Cart } from '@commercetools/platform-sdk';

export class CartState {
  private static instance: CartState;
  private cartId: string | null = null;
  private cart: Cart | null = null;

  private constructor() {}

  public static getInstance(): CartState {
    if (!CartState.instance) {
      CartState.instance = new CartState();
    }
    return CartState.instance;
  }

  public setCartId(cartId: string): void {
    this.cartId = cartId;
  }

  public getCartId(): string | null {
    return this.cartId;
  }

  public setCart(cart: Cart): void {
    this.cart = cart;
    this.cartId = cart.id;
  }

  public getCart(): Cart | null {
    return this.cart;
  }

  public getCartVersion(): number | undefined {
    return this.cart?.version;
  }

  public clearCartId(): void {
    this.cartId = null;
    this.cart = null;
  }
}

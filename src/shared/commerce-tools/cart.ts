export class CartState {
  private static instance: CartState;
  private cartId: string | null = null;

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

  public clearCartId(): void {
    this.cartId = null;
  }
}

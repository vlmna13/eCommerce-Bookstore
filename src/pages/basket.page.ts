import BaseComponent from '../shared/base-component';
import { CartState } from '../shared/commerce-tools/cart';
import {
  getAnonymousCart,
  getAuthorizedCart,
  removeProductFromCart,
  changeLineItemQuantity,
  deleteCart,
  createAuthorizedCart,
  createAnonymousCart,
} from '../shared/commerce-tools/product-methods';
import User from '../shared/commerce-tools/user';
import ProductListView from '../view/basket-page/basket.view';
import EmptyBasketView from '../view/basket-page/empty-basket.view';
import HeaderView from '../view/main/header/header.view';
import type { LineItem } from '@commercetools/platform-sdk';

export default class BasketPage {
  private header: HeaderView;
  private container: BaseComponent<'div'>;
  private productList: ProductListView | null = null;
  private emptyBasket: EmptyBasketView;
  private products: LineItem[] = [];
  private currency: string = 'USD';

  constructor() {
    this.header = HeaderView.getInstance();
    this.container = new BaseComponent({
      tag: 'div',
      className: ['basket-page'],
    });
    this.emptyBasket = new EmptyBasketView();

    globalThis.addEventListener('hashchange', () => {
      if (globalThis.location.hash === '#/basket') {
        void this.renderBasket();
      }
    });
  }

  public showPage(): void {
    document.body.append(this.container.getNode());
    document.body.prepend(this.header.getNode());
    void this.renderBasket();
  }

  public destroy(): void {
    this.header.destroy();
    if (this.productList) {
      this.productList.destroy();
    }
    this.emptyBasket.destroy();
    this.container.destroy();
  }

  private async renderBasket(): Promise<void> {
    this.container.getNode().textContent = '';

    const cart = User.getInstance().isAuthenticated()
      ? await getAuthorizedCart()
      : await getAnonymousCart();

    if (!cart || cart.lineItems.length === 0) {
      this.renderEmptyBasket();
      return;
    }

    this.products = cart.lineItems;
    this.currency = cart.totalPrice.currencyCode;

    if (this.productList) {
      this.productList.destroy();
    }
    this.productList = new ProductListView();

    this.productList.renderProducts(
      this.products,
      (item) => {
        void this.changeQuantity(item, 1);
      },
      (item) => {
        void this.changeQuantity(item, -1);
      },
      (item) => {
        void this.removeProduct(item);
      }
    );
    this.productList.setTotalSum(
      cart.totalPrice.centAmount / 100,
      this.currency
    );
    this.productList.setOnClear(() => {
      void this.clearBasket();
    });
    this.container.getNode().append(this.productList.getNode());
  }

  private renderEmptyBasket(): void {
    this.container.getNode().textContent = '';
    this.container.getNode().append(this.emptyBasket.getNode());
  }

  private async changeQuantity(item: LineItem, delta: number): Promise<void> {
    const newQty = item.quantity + delta;
    await (newQty > 0
      ? changeLineItemQuantity(item.id, newQty)
      : removeProductFromCart(item.productId));
    await this.renderBasket();
  }

  private async removeProduct(item: LineItem): Promise<void> {
    await removeProductFromCart(item.productId);
    await this.renderBasket();
  }

  private async clearBasket(): Promise<void> {
    const cartState = CartState.getInstance();
    const cartId = cartState.getCartId();

    if (cartId) {
      await deleteCart(cartId);
    }

    const newCart = User.getInstance().isAuthenticated()
      ? await createAuthorizedCart()
      : await createAnonymousCart();

    cartState.setCart(newCart);

    await this.renderBasket();
  }
}

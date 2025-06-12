import BaseComponent from '../shared/base-component';
import { CartState } from '../shared/commerce-tools/cart';
import {
  getAnonymousCart,
  getAuthorizedCart,
} from '../shared/commerce-tools/product-methods';
import User from '../shared/commerce-tools/user';
import ProductListView from '../view/basket-page/basket.view';
import EmptyBasketView from '../view/basket-page/empty-basket.view';
import HeaderView from '../view/main/header/header.view';

export default class BasketPage {
  private emptyBasket: EmptyBasketView;
  private basketPage: BaseComponent<'div'>;
  private header: HeaderView;
  private productList: ProductListView;

  constructor() {
    this.basketPage = new BaseComponent({
      tag: 'div',
      className: ['basket-page-container'],
    });

    this.header = HeaderView.getInstance();
    this.emptyBasket = new EmptyBasketView();
    this.productList = new ProductListView();

    globalThis.addEventListener('hashchange', () => {
      if (globalThis.location.hash === '#/basket') {
        if (CartState.getInstance().getCartId() === null) {
          this.renderEmptyBasket();
        } else {
          this.renderBasket();
        }
      }
    });

    this.renderEmptyBasket(); // показываю пустую корзину на случай если юзер сразу зайдёт на этот URL
  }

  public showPage(): void {
    document.body.append(this.basketPage.getNode());
    document.body.prepend(this.header.getNode());
  }

  public destroy(): void {
    this.header.destroy();
    this.basketPage.destroy();
  }

  private renderEmptyBasket(): void {
    this.basketPage.getNode().textContent = '';
    this.basketPage.getNode().append(this.header.getNode());
    this.basketPage.getNode().append(this.emptyBasket.getNode());
  }

  private renderBasket(): void {
    this.basketPage.getNode().textContent = '';
    this.basketPage.getNode().append(this.header.getNode());
    if (User.getInstance().id) {
      this.renderUserCart();
    } else {
      this.renderAnonymousCart();
    }
  }

  private renderAnonymousCart(): void {
    this.basketPage.getNode().append(this.productList.getNode());
    getAnonymousCart()
      .then((cart) => {
        if (cart) {
          console.log(cart.lineItems);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }

  private renderUserCart(): void {
    this.basketPage.getNode().append(this.productList.getNode());
    getAuthorizedCart()
      .then((cart) => {
        if (cart) {
          console.log(cart.lineItems);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }
}

import BaseComponent from '../../shared/base-component';
import ProductListView from './product-list.view';
import EmptyBasketView from './empty-basket.view';
import PromoFieldView from './promo-field.view';
import PromoFieldService from '../../service/basket-page/promo-field.service';
import { BasketService } from '../../service/basket-page/basket.service';
import User from '../../shared/commerce-tools/user';
import type { Cart, LineItem } from '@commercetools/platform-sdk';

const currencySymbol = '$';

export default class BasketView extends BaseComponent<'div'> {
  private productList: ProductListView | null = null;
  private emptyBasket: EmptyBasketView;
  private promoField: PromoFieldView;

  constructor() {
    super({ tag: 'div', className: ['basket-page'] });
    this.emptyBasket = new EmptyBasketView();
    this.promoField = new PromoFieldView();
    new PromoFieldService(this.promoField, () => {
      void this.renderBasket();
    });
  }
  private static async fetchCart(): Promise<Cart | null> {
    return BasketService.getCart(User.getInstance().isAuthenticated());
  }

  private static isCartEmpty(cart: Cart | null): boolean {
    return !cart || cart.lineItems.length === 0;
  }

  public async show(): Promise<void> {
    await this.renderBasket();
  }

  public destroy(): void {
    if (this.productList) this.productList.destroy();
    this.emptyBasket.destroy();
    this.promoField.getNode().remove();
    this.getNode().remove();
  }

  private async renderBasket(): Promise<void> {
    this.clearView();

    const cart = await BasketView.fetchCart();
    if (!cart || BasketView.isCartEmpty(cart)) {
      this.showEmptyBasket();
      return;
    }

    this.renderProductList(cart);
    this.updateTotal(cart);

    if (this.productList) {
      this.getNode().append(
        this.promoField.getNode(),
        this.productList.getNode()
      );
    }
  }

  private clearView(): void {
    this.getNode().textContent = '';
    if (this.productList) this.productList.destroy();
  }

  private showEmptyBasket(): void {
    this.getNode().append(this.emptyBasket.getNode());
  }

  private renderProductList(cart: Cart): void {
    this.productList = new ProductListView(cart.lineItems, {
      onPlus: (item: LineItem): void =>
        void BasketService.changeQuantity(item, 1).then(() =>
          this.renderBasket()
        ),
      onMinus: (item: LineItem): void =>
        void BasketService.changeQuantity(item, -1).then(() =>
          this.renderBasket()
        ),
      onRemove: (item: LineItem): void =>
        void BasketService.removeProduct(item).then(() => this.renderBasket()),
      onClear: (): void =>
        void BasketService.clearBasket().then(() => this.renderBasket()),
    });
  }

  private updateTotal(cart: Cart): void {
    const discount =
      cart.discountOnTotalPrice?.discountedAmount?.centAmount ?? 0;
    const oldSum =
      discount > 0 ? (cart.totalPrice.centAmount + discount) / 100 : undefined;
    const newSum = cart.totalPrice.centAmount / 100;

    if (oldSum && oldSum > newSum) {
      if (this.productList) {
        this.productList.setDiscountedTotalSum(newSum, oldSum);
      }
    } else {
      if (this.productList) {
        this.productList.setTotalSum(newSum, currencySymbol);
      }
    }
  }
}

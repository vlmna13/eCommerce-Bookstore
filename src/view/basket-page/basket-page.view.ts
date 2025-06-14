import BaseComponent from '../../shared/base-component';
import ProductListView from './product-list.view';
import EmptyBasketView from './empty-basket.view';
import PromoFieldView from './promo-field.view';
import PromoFieldService from '../../service/basket-page/promo-field.service';
import { BasketService } from '../../service/basket-page/basket.service';
import User from '../../shared/commerce-tools/user';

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
    this.getNode().textContent = '';
    const cart = await BasketService.getCart(
      User.getInstance().isAuthenticated()
    );

    if (!cart || cart.lineItems.length === 0) {
      this.getNode().append(this.emptyBasket.getNode());
      return;
    }

    if (this.productList) this.productList.destroy();
    this.productList = new ProductListView(cart.lineItems, {
      onPlus: (item): void =>
        void BasketService.changeQuantity(item, 1).then(() =>
          this.renderBasket()
        ),
      onMinus: (item): void =>
        void BasketService.changeQuantity(item, -1).then(() =>
          this.renderBasket()
        ),
      onRemove: (item): void =>
        void BasketService.removeProduct(item).then(() => this.renderBasket()),
      onClear: (): void =>
        void BasketService.clearBasket().then(() => this.renderBasket()),
    });

    let oldSum: number | undefined;
    const discount =
      cart.discountOnTotalPrice?.discountedAmount?.centAmount ?? 0;
    if (discount > 0) {
      oldSum = (cart.totalPrice.centAmount + discount) / 100;
    }

    const newSum = cart.totalPrice.centAmount / 100;
    const currency = cart.totalPrice.currencyCode;

    if (oldSum && oldSum > newSum) {
      this.productList.setDiscountedTotalSum(newSum, currency, oldSum);
    } else {
      this.productList.setTotalSum(newSum, currency);
    }

    this.getNode().append(
      this.promoField.getNode(),
      this.productList.getNode()
    );
  }
}

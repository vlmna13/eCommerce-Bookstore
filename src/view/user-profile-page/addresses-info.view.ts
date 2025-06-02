import { type Address } from '@commercetools/platform-sdk';
import BaseComponent from '../../shared/base-component';
import DefaultBillingAddressView from './default-billing-address.view';
import DefaultShippingAddressView from './default-shipping-address.view';
import AllAddressesView from './all-addresses.view';

export default class AddressesInfoView extends BaseComponent<'section'> {
  public billingAddress: DefaultBillingAddressView;
  public shippingAddress: DefaultShippingAddressView;
  public allAddresses: AllAddressesView;

  constructor(parent: HTMLElement) {
    super({
      parentNode: parent,
      tag: 'section',
      className: ['addresses-info-section'],
      content: 'Addresses Information',
    });

    this.billingAddress = new DefaultBillingAddressView(this.getNode());
    this.shippingAddress = new DefaultShippingAddressView(this.getNode());
    this.allAddresses = new AllAddressesView(this.getNode());
  }

  public updateDefaultBillingAddress(
    addresses: Address[],
    defaultAddressId: string
  ): void {
    addresses.forEach((address) => {
      if (address.id === defaultAddressId) {
        this.billingAddress.address.getNode().textContent = `${address.country}, ${address.city}, ${address.streetName}, ${address.postalCode}`;
      }
    });
  }

  public updateDefaultShippingAddress(
    addresses: Address[],
    defaultAddressId: string
  ): void {
    addresses.forEach((address) => {
      if (address.id === defaultAddressId) {
        this.shippingAddress.address.getNode().textContent = `${address.country}, ${address.city}, ${address.streetName}, ${address.postalCode}`;
      }
    });
  }

  public updateAllAddresses(addresses: Address[]): void {
    this.allAddresses.clearAdresses();
    addresses.forEach((address) => this.allAddresses.addAddress(address));
  }
}

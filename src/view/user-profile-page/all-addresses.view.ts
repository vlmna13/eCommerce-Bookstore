import BaseComponent from '../../shared/base-component';
import { type Address } from '@commercetools/platform-sdk';

export default class AllAddressesView extends BaseComponent<'div'> {
  public addresses: BaseComponent<'ul'>;

  constructor(parent: HTMLElement) {
    super({
      parentNode: parent,
      tag: 'div',
      className: ['info-container', 'list'],
    });

    new BaseComponent({
      parentNode: this.getNode(),
      tag: 'div',
      className: ['info-title'],
      content: 'All addresses:',
    });

    this.addresses = new BaseComponent({
      parentNode: this.getNode(),
      tag: 'ul',
      className: ['user-addresses'],
    });
  }

  public addAddress(address: Address): void {
    new BaseComponent<'li'>({
      parentNode: this.addresses.getNode(),
      tag: 'li',
      className: ['user-address'],
      content: `${address.country}, ${address.city}, ${address.streetName}, ${address.postalCode}`,
    });
  }

  public clearAdresses(): void {
    this.addresses.getNode().textContent = '';
  }
}

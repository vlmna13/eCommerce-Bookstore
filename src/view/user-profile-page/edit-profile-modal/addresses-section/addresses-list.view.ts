import BaseComponent from '../../../../shared/base-component';
import User from '../../../../shared/commerce-tools/user';
import AddressView from './address.view';

const NOT_SET: string = 'Not set';

export default class AddressesListView extends BaseComponent<'ul'> {
  private static instance: AddressesListView;

  constructor() {
    super({
      tag: 'ul',
      className: ['addresses-list'],
    });

    if (!AddressesListView.instance) {
      AddressesListView.instance = this;
    }
  }

  public static showAddresses(): void {
    AddressesListView.instance.getNode().textContent = '';

    User.getInstance().addresses.forEach((address) => {
      AddressesListView.instance
        .getNode()
        .append(
          new AddressView(
            address.country || NOT_SET,
            address.city || NOT_SET,
            address.streetName || NOT_SET,
            address.postalCode || NOT_SET,
            address.id || NOT_SET
          ).getNode()
        );
    });
  }
}

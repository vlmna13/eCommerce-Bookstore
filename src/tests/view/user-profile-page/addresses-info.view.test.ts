import type { Address } from '@commercetools/platform-sdk';
import AddressesInfoView from '../../../view/user-profile-page/addresses-info.view';

describe('AddressesInfoView', () => {
  const parent = document.createElement('div');
  const view = new AddressesInfoView(parent);
  const node = view.getNode();
  const mockAddresses: Address[] = [
    {
      id: 'default',
      country: 'BY',
      city: 'Big',
      streetName: 'Narrow',
      postalCode: '123456',
    },
  ];

  it('should create addresses section', () => {
    expect(node.parentElement).toBe(parent);
    expect(node).toBeInstanceOf(HTMLElement);
    expect(node.classList.contains('addresses-info-section')).toBeTruthy();
    expect(node.children.length).toBe(3);
  });

  it('should update adresses with updateAllAddresses method', () => {
    view.updateAllAddresses([
      {
        country: 'BY',
      },
      {
        country: 'JP',
      },
    ]);

    expect(view.allAddresses.addresses.getNode().children.length).toBe(2);

    view.updateAllAddresses(mockAddresses);

    expect(view.allAddresses.addresses.getNode().children.length).toBe(1);
  });

  it('should update default billing address with updateDefaultBillingAddress method', () => {
    view.updateDefaultBillingAddress(mockAddresses, 'default');

    expect(view.billingAddress.address.getNode().textContent).toBe(
      'BY, Big, Narrow, 123456'
    );
  });

  it('should update default shipping address with updateDefaultShippingAddress method', () => {
    view.updateDefaultShippingAddress(mockAddresses, 'default');

    expect(view.shippingAddress.address.getNode().textContent).toBe(
      'BY, Big, Narrow, 123456'
    );
  });
});

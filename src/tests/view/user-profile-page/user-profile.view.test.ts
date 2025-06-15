import type { Address, Customer } from '@commercetools/platform-sdk';
import BaseComponent from '../../../shared/base-component';
import AddressesInfoView from '../../../view/user-profile-page/addresses-info.view';
import PersonalInfoView from '../../../view/user-profile-page/personal-info.view';
import UserProfileView from '../../../view/user-profile-page/user-profile.view';

describe('UserProfileView', () => {
  const view = new UserProfileView();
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
  const mockCustomer: Customer = {
    id: 'mock',
    firstName: 'Olof',
    addresses: mockAddresses,
    version: 1,
    createdAt: '2025-01-01',
    lastModifiedAt: '2025-01-01',
    email: 'some@email.com',
    isEmailVerified: false,
    authenticationMode: 'Password',
    defaultBillingAddressId: 'default',
    defaultShippingAddressId: 'default',
    stores: [],
  };

  it('should create element with proper children, tag, class', () => {
    expect(view).toBeInstanceOf(BaseComponent);
    expect(node.classList.contains('user-profile')).toBeTruthy();
    expect(node.children.length).toBe(3);
  });

  it('should return instances of children element with get methods', () => {
    expect(UserProfileView.getInstance()).toBe(view);
    expect(UserProfileView.getPersonalInfoView()).toBeInstanceOf(
      PersonalInfoView
    );
    expect(UserProfileView.getAddressesInfoView()).toBeInstanceOf(
      AddressesInfoView
    );
  });

  it('should update user info with updateUserPage method', () => {
    view.updateUserPage(mockCustomer);

    expect(
      UserProfileView.getPersonalInfoView().userBirthDate.getNode().textContent
    ).toBe('Date of Birth:not set');
    expect(
      UserProfileView.getPersonalInfoView().userFirstName.getNode().textContent
    ).toBe('First Name:Olof');
    expect(
      UserProfileView.getPersonalInfoView().userLastName.getNode().textContent
    ).toBe('Last Name:not set');
  });
});

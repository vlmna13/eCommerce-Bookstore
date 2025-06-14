import AddressBtns from '../../../../view/user-profile-page/edit-profile-modal/addresses-section/address-btns.view';
import AddressView from '../../../../view/user-profile-page/edit-profile-modal/addresses-section/address.view';

describe('AddressView', () => {
  const view = new AddressView('BY', 'Big', 'Narrow', '123456', 'default');

  it('should create element with address content and different btns', () => {
    expect(view.addressBtns).toBeInstanceOf(AddressBtns);
    expect(view.getNode().children.length).toBe(4);
  });
});

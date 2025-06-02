import DeleteAddressBtnComponent from '../../../../components/user-profile-page/edit-profile-modal/addresses-section/delete-address-btn.component';
import SetDefaultBillingBtnComponent from '../../../../components/user-profile-page/edit-profile-modal/addresses-section/set-default-billing-btn.component';
import SetDefaultShippingBtnComponent from '../../../../components/user-profile-page/edit-profile-modal/addresses-section/set-default-shipping-btn.component';
import BaseComponent from '../../../../shared/base-component';
import AddEditAddressView from './add-edit-address.view';

const EDIT_ICON = '✎';

export default class AddressBtns extends BaseComponent<'div'> {
  public editAddressBtn: BaseComponent<'button'>;
  public deleteBtn: DeleteAddressBtnComponent;
  public setDefaultShippingBtn: SetDefaultShippingBtnComponent;
  public setDefaultBillingBtn: SetDefaultBillingBtnComponent;

  constructor(
    addressId: string,
    addressCountry: string,
    addressCity: string,
    addressStreet: string,
    addressPostalCode: string
  ) {
    super({
      tag: 'div',
      className: ['address-btn'],
    });

    this.editAddressBtn = new BaseComponent({
      tag: 'button',
      className: ['edit-address-btn', 'btn'],
      content: EDIT_ICON,
    });

    this.editAddressBtn.getNode().addEventListener('click', () => {
      new AddEditAddressView(
        'edit',
        addressCountry,
        addressCity,
        addressStreet,
        addressPostalCode,
        addressId
      );
    });

    this.setDefaultShippingBtn = new SetDefaultShippingBtnComponent(addressId);
    this.setDefaultBillingBtn = new SetDefaultBillingBtnComponent(addressId);
    this.deleteBtn = new DeleteAddressBtnComponent(addressId);
  }
}

import DeleteAddressBtnComponent from '../../../../components/user-profile-page/edit-profile-modal/addresses-section/delete-address-btn.component';
import SetDefaultBillingBtnComponent from '../../../../components/user-profile-page/edit-profile-modal/addresses-section/set-default-billing-btn.component';
import SetDefaultShippingBtnComponent from '../../../../components/user-profile-page/edit-profile-modal/addresses-section/set-default-shipping-btn.component';
import BaseComponent from '../../../../shared/base-component';

export default class AddressBtns extends BaseComponent<'div'> {
  // public editBtn:
  public deleteBtn: DeleteAddressBtnComponent;
  public setDefaultShippingBtn: SetDefaultShippingBtnComponent;
  public setDefaultBillingBtn: SetDefaultBillingBtnComponent;

  constructor(addressId: string) {
    super({
      tag: 'div',
      className: ['address-btn'],
    });

    this.setDefaultShippingBtn = new SetDefaultShippingBtnComponent(addressId);
    this.setDefaultBillingBtn = new SetDefaultBillingBtnComponent(addressId);
    this.deleteBtn = new DeleteAddressBtnComponent(addressId);
  }
}

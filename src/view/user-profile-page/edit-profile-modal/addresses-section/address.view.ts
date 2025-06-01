import BaseComponent from '../../../../shared/base-component';
import AddressBtns from './address-btns.view';

export default class AddressView extends BaseComponent<'li'> {
  public addressBtns: AddressBtns;

  constructor(
    addressCountry: string,
    addressCity: string,
    addressStreet: string,
    addressPostalCode: string,
    addressId: string
  ) {
    super({
      tag: 'li',
      className: ['address'],
      content: `${addressCountry}, ${addressCity}, ${addressStreet}, ${addressPostalCode}`,
    });

    this.addressBtns = new AddressBtns(
      addressId,
      addressCountry,
      addressCity,
      addressStreet,
      addressPostalCode
    );

    this.getNode().append(this.addressBtns.editAddressBtn.getNode());
    this.getNode().append(this.addressBtns.deleteBtn.btn.getNode());
    this.getNode().append(this.addressBtns.setDefaultBillingBtn.btn.getNode());
    this.getNode().append(this.addressBtns.setDefaultShippingBtn.btn.getNode());
  }
}

import BaseComponent from '../../../shared/base-component';
import AddEditAddressView from './addresses-section/add-edit-address.view';
import AddressesListView from './addresses-section/addresses-list.view';

export default class ChangeAddressesView extends BaseComponent<'div'> {
  public list: AddressesListView;
  private addNewAddressBtn: BaseComponent<'button'>;

  constructor() {
    super({
      tag: 'div',
      className: ['edit-addresses'],
    });

    this.list = new AddressesListView();
    this.addNewAddressBtn = new BaseComponent({
      tag: 'button',
      className: ['add-new-address-btn', 'btn'],
      content: 'Add new address',
    });
    this.addNewAddressBtn.getNode().addEventListener('click', () => {
      new AddEditAddressView('add').show();
    });
  }

  public render(parent: HTMLElement): void {
    parent.append(this.getNode());
    this.getNode().append(this.list.getNode());
    AddressesListView.showAddresses();
    this.getNode().append(this.addNewAddressBtn.getNode());
  }
}

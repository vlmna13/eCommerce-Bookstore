import BaseComponent from '../../../shared/base-component';
import AddressesListView from './addresses-section/addresses-list.view';

export default class ChangeAddressesView extends BaseComponent<'div'> {
  public list: AddressesListView;

  constructor() {
    super({
      tag: 'div',
      className: ['edit-addresses'],
    });

    this.list = new AddressesListView();
  }

  public render(parent: HTMLElement): void {
    parent.append(this.getNode());
    this.getNode().append(this.list.getNode());
    AddressesListView.showAddresses();
  }
}

import './user-profile.css';
import { type Customer } from '@commercetools/platform-sdk';
import BaseComponent from '../../shared/base-component';
import PersonalInfoView from './personal-info.view';
import AddressesInfoView from './addresses-info.view';
import EditInfoBtnComponent from '../../components/user-profile-page/edit-info-btn.component';
import EditModalContainerView from './edit-profile-modal/edit-modal-container.view';

export default class UserProfileView extends BaseComponent<'main'> {
  public static instance: UserProfileView;
  public editBtn: EditInfoBtnComponent;
  private editModal: EditModalContainerView;
  private personalInfo: PersonalInfoView;
  private addressesInfo: AddressesInfoView;

  constructor() {
    super({
      tag: 'main',
      className: ['user-profile'],
    });

    if (!UserProfileView.instance) {
      UserProfileView.instance = this;
    }

    this.editModal = new EditModalContainerView();
    this.personalInfo = new PersonalInfoView(this.getNode());
    this.addressesInfo = new AddressesInfoView(this.getNode());
    this.editBtn = new EditInfoBtnComponent(this.getNode(), this.editModal);
  }

  public static getInstance(): UserProfileView {
    return UserProfileView.instance;
  }

  public static getPersonalInfoView(): PersonalInfoView {
    return this.getInstance().personalInfo;
  }

  public static getAddressesInfoView(): AddressesInfoView {
    return this.getInstance().addressesInfo;
  }

  public updateUserPage(customerData: Customer): void {
    this.personalInfo.updateFirstName(customerData.firstName || 'not set');
    this.personalInfo.updateLastName(customerData.lastName || 'not set');
    this.personalInfo.updateBirthDate(customerData.dateOfBirth || 'not set');
    this.addressesInfo.updateDefaultBillingAddress(
      customerData.addresses,
      customerData.defaultBillingAddressId || 'not set'
    );
    this.addressesInfo.updateDefaultShippingAddress(
      customerData.addresses,
      customerData.defaultShippingAddressId || 'not set'
    );
    this.addressesInfo.updateAllAddresses(customerData.addresses);
  }
}

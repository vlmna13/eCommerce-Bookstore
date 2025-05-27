import './user-profile.css';
import { type Customer } from '@commercetools/platform-sdk';
import BaseComponent from '../../shared/base-component';
import PersonalInfoView from './personal-info.view';
import AddressesInfoView from './addresses-info.view';
import EditInfoBtnComponent from '../../components/user-profile-page/edit-info-btn.component';

export default class UserProfileView extends BaseComponent<'main'> {
  public static instance: UserProfileView;
  public editBtn: EditInfoBtnComponent;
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

    this.personalInfo = new PersonalInfoView(this.getNode());
    this.addressesInfo = new AddressesInfoView(this.getNode());
    this.editBtn = new EditInfoBtnComponent(this.getNode());
  }

  public static getInstance(): UserProfileView {
    return UserProfileView.instance;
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

import SubmitEditedAddressBtnService from '../../../../service/user-profile-page/edit-profile-modal/addresses-section/submit-edited-address-btn.service';
import type { InputFieldView } from '../../../../shared/input-field.view';
import type { SelectFieldView } from '../../../../view/registration-page/select-field.view';
import type AddEditAddressView from '../../../../view/user-profile-page/edit-profile-modal/addresses-section/add-edit-address.view';
import SubmitEditedAddressBtnView from '../../../../view/user-profile-page/edit-profile-modal/addresses-section/submit-edited-address-btn.view';

export default class SubmitEditedAddressBtnComponent {
  public btn: SubmitEditedAddressBtnView;

  constructor(
    addressFields: {
      street: InputFieldView;
      city: InputFieldView;
      postalCode: InputFieldView;
      country: SelectFieldView;
    },
    addressId: string,
    addressField: AddEditAddressView
  ) {
    this.btn = new SubmitEditedAddressBtnView();
    new SubmitEditedAddressBtnService(
      this.btn,
      addressFields,
      addressId,
      addressField
    );
  }
}

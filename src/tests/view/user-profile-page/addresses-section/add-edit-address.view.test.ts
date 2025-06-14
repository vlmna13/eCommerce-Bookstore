import { InputFieldView } from '../../../../shared/input-field.view';
import { SelectFieldView } from '../../../../view/registration-page/select-field.view';
import AddEditAddressView from '../../../../view/user-profile-page/edit-profile-modal/addresses-section/add-edit-address.view';

describe('AddEditAddressView', () => {
  const addView = new AddEditAddressView('add');
  const editView = new AddEditAddressView(
    'edit',
    'BY',
    'Big',
    'Narrow',
    '123456',
    'default'
  );

  it('should create modal with proper fields', () => {
    expect(addView.getNode()).toBeInstanceOf(HTMLFormElement);
    expect(addView.fields.city).toBeInstanceOf(InputFieldView);
    expect(addView.fields.street).toBeInstanceOf(InputFieldView);
    expect(addView.fields.postalCode).toBeInstanceOf(InputFieldView);
    expect(addView.fields.country).toBeInstanceOf(SelectFieldView);
  });

  it('should set error message with setFieldError method', () => {
    addView.setFieldError('city', 'Wrong city format');

    expect(addView.fields.city.getNode().children[2].textContent).toBe(
      'Wrong city format'
    );

    addView.setFieldError('city', null);

    expect(addView.fields.city.getNode().children[2].textContent).toBe('');
  });

  it('should create view with filled out forms in edit mode', () => {
    expect(editView.fields.city.getInputNode().value).toBe('Big');
    expect(editView.fields.country.getSelectNode().value).toBe('BY');
    expect(editView.fields.street.getInputNode().value).toBe('Narrow');
    expect(editView.fields.postalCode.getInputNode().value).toBe('123456');
  });
});

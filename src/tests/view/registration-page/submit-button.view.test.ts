import { SubmitButtonView } from '../../../view/registration-page/submit-button.view';

describe('LoginBtnView', () => {
  it('should create a button element with the correct class and text', () => {
    const buttonView = new SubmitButtonView();
    const node = buttonView.getNode();

    expect(node.tagName).toBe('BUTTON');
    expect(node.classList.contains('form-submit')).toBe(true);
    expect(node.textContent).toBe('Register');
    expect(node.type).toBe('submit');
  });

  it('enable() and disable() methods should change button disable property', () => {
    const buttonView = new SubmitButtonView();
    buttonView.enable();
    expect(buttonView.getNode().disabled).toBeFalsy();
    buttonView.disable();
    expect(buttonView.getNode().disabled).toBeTruthy();
  });
});

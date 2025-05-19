import LoginBtnView from '../../../../view/main/header/login-btn.view';

describe('LoginBtnView', () => {
  it('should create a button element with the correct class and text', () => {
    const buttonView = new LoginBtnView();
    const node = buttonView.getNode();

    expect(node.tagName).toBe('BUTTON');
    expect(node.classList.contains('login-btn')).toBe(true);
    expect(node.textContent).toBe('Log in');
  });

  it('hide() and show() methods should properly toggle "hidden" class', () => {
    const buttonView = new LoginBtnView();

    buttonView.hide();
    expect(buttonView.getNode().classList.contains('hidden')).toBeTruthy();
    buttonView.show();
    expect(buttonView.getNode().classList.contains('hidden')).toBeFalsy();
  });
});

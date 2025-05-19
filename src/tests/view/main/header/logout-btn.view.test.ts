import LogoutBtnView from '../../../../view/main/header/logout-btn.view';

describe('LogoutBtnView', () => {
  const buttonView = new LogoutBtnView();

  it('should create a button element with the correct class and text', () => {
    const node = buttonView.getNode();

    expect(node.tagName).toBe('BUTTON');
    expect(node.classList.contains('logout-btn')).toBe(true);
    expect(node.textContent).toBe('Logout');
  });

  it('hide() and show() methods should properly toggle "hidden" class', () => {
    buttonView.hide();
    expect(buttonView.getNode().classList.contains('hidden')).toBeTruthy();
    buttonView.show();
    expect(buttonView.getNode().classList.contains('hidden')).toBeFalsy();
  });
});

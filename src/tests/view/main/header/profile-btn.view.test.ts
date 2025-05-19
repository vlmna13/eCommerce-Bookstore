import ProfileBtnView from '../../../../view/main/header/profile-btn.view';

describe('ProfileBtnView', () => {
  const profileBtn = new ProfileBtnView();

  it('should create svg element with correct class and attributes', () => {
    expect(profileBtn.getNode()).toBeInstanceOf(SVGElement);
    expect(
      profileBtn.getNode().classList.contains('profile-icon')
    ).toBeTruthy();
  });

  it('show() and hide() should toggle "hidden" class', () => {
    profileBtn.hide();
    expect(profileBtn.getNode().classList.contains('hidden')).toBeTruthy();
    profileBtn.show();
    expect(profileBtn.getNode().classList.contains('hidden')).toBeFalsy();
  });

  it('destroy() should remove element from DOM', () => {
    document.body.append(profileBtn.getNode());
    expect(profileBtn.getNode().parentElement).toBe(document.body);
    profileBtn.destroy();
    expect(profileBtn.getNode().parentElement).toBeFalsy();
  });
});

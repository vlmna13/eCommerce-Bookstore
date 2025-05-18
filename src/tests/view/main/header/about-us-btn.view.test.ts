import AboutUsBtnView from '../../../../view/main/header/about-us-btn.view';

describe('AboutUsBtnView', () => {
  it('should create a button element with the correct class and text', () => {
    const buttonView = new AboutUsBtnView();
    const node = buttonView.getNode();

    expect(node.tagName).toBe('BUTTON');
    expect(node.classList.contains('about-us-btn')).toBe(true);
    expect(node.textContent).toBe('About Us');
  });
});

import LogoView from '../../../../view/main/header/logo.view';

describe('LogoView', () => {
  it('should create logo consisting from text and <span> child', () => {
    const logo = new LogoView();
    const node = logo.getNode();

    expect(node.children.length).toBe(1);
    expect(node.textContent).toBe('BOOKWORMS');
    expect(node.className).toBe('logo');
  });
});

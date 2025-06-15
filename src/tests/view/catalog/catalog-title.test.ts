import TitleView from '../../../view/catalog/catalog-title.view';

describe('TitleView', () => {
  const view = new TitleView();

  it('should create element with proper tag and title', () => {
    expect(view.getNode().classList.contains('catalog-title')).toBeTruthy();
    expect(view.getNode()).toBeInstanceOf(HTMLHeadingElement);
  });

  it('should set title content with setTitle method', () => {
    view.setTitle('XLEBUSHEK');
    expect(view.getNode().textContent).toBe('XLEBUSHEK');
  });
});

import CatalogBtnView from '../../../../view/main/header/catalog-btn.view';

describe('CatalogBtnView', () => {
  it('should create a button element with the correct class and text', () => {
    const buttonView = new CatalogBtnView();
    const node = buttonView.getNode();

    expect(node.tagName).toBe('BUTTON');
    expect(node.classList.contains('catalog-btn')).toBe(true);
    expect(node.textContent).toBe('Catalog');
  });
});

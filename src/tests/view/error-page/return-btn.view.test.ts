import ReturnBtnView from '../../../view/error-page/return-btn.view';

describe('ReturnBtnView', () => {
  const container = document.createElement('div');
  const returnBtn = new ReturnBtnView(container);

  it('should create button with content/class and to be child of set container', () => {
    expect(returnBtn.getNode().textContent).toBe('Return');
    expect(returnBtn.getNode().className).toBe('return-btn');
    expect(returnBtn.getNode().parentElement).toBe(container);
  });
});

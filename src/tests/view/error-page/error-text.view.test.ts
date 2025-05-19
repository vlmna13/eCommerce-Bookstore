import ErrorTextView from '../../../view/error-page/error-text.view';

describe('ErrorTextView', () => {
  const parent = document.createElement('div');
  const errorText = new ErrorTextView(parent);

  it('should create element with some error text content', () => {
    expect(errorText.getNode().parentElement).toBe(parent);
    expect(errorText.getNode().textContent).toBeTruthy();
    expect(errorText.getNode().className).toBe('error-txt');
  });
});

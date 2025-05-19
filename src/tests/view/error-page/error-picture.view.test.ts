import ErrorPictureView from '../../../view/error-page/error-picture.view';

describe('ErrorPictureView', () => {
  const parent = document.createElement('div');
  const errorPicture = new ErrorPictureView(parent);

  it('should create img element', () => {
    expect(errorPicture.getNode().parentElement).toBe(parent);
    expect(errorPicture.getNode().alt).toBeTruthy();
    expect(errorPicture.getNode().className).toBe('error-img');
    expect(errorPicture.getNode().src).toBeTruthy();
  });
});

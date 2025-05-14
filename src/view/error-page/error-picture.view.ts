import BaseComponent from '../../shared/base-component';

export default class ErrorPictureView extends BaseComponent<'img'> {
  constructor(container: HTMLDivElement) {
    super({
      tag: 'img',
      className: ['error-img'],
      parentNode: container,
    });

    this.getNode().src = 'error-page/girl-reading-book.png';
    this.getNode().alt = 'girl reading book';
  }
}

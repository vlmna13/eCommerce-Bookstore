import BaseComponent from '../../shared/base-component';

export default class ReturnBtnView extends BaseComponent<'button'> {
  constructor(container: HTMLDivElement) {
    super({
      tag: 'button',
      className: ['return-btn'],
      content: 'Return',
      parentNode: container,
    });
  }
}

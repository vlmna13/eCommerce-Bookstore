import BaseComponent from '../../../shared/base-component';

export default class ReturnBtnView extends BaseComponent<'div'> {
  constructor() {
    super({
      tag: 'div',
      className: [''],
      content: 'Return',
    });

    this.getNode().addEventListener('click', () => {
      // clean current view
      // open first edit fields
    });
  }
}

import BaseComponent from '../../../shared/base-component';

export default class LogoView extends BaseComponent<'div'> {
  constructor() {
    super({
      tag: 'div',
      className: ['logo'],
      content: 'BOOK',
    });

    const logoPart = new BaseComponent<'span'>({
      tag: 'span',
      className: ['logo-part'],
      parentNode: this.getNode(),
      content: 'WORMS',
    });

    this.getNode().append(logoPart.getNode());
  }
}

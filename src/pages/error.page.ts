import BaseComponent from '../shared/base-component';

export default class ErrorPage extends BaseComponent<'div'> {
  constructor() {
    super({
      tag: 'div',
      className: ['error-page'],
      content: 'Soon to be Error Page',
    });
  }

  public showPage(): void {
    document.body.append(this.getNode());
  }
}

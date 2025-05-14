import BaseComponent from '../shared/base-component';
import ErrorContainerView from '../view/error-page/error-container.view';

export default class ErrorPage {
  public errorPage: BaseComponent<'div'>;

  constructor() {
    this.errorPage = new BaseComponent({
      tag: 'div',
      className: ['error-page'],
    });

    new ErrorContainerView(this.errorPage);
  }

  public showPage(): void {
    document.body.append(this.errorPage.getNode());
  }

  public destroy(): void {
    this.errorPage.destroy();
  }
}

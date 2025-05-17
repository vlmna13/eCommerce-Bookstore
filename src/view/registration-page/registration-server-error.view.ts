import BaseComponent from '../../shared/base-component';

export class ServerErrorView extends BaseComponent<'div'> {
  private serverErrorView: BaseComponent<'div'>;
  constructor() {
    super({
      tag: 'div',
      className: ['form-field'],
    });

    this.serverErrorView = new BaseComponent<'div'>({
      tag: 'div',
      className: ['server-error-message'],
    });
    this.serverErrorView.getNode().style.display = 'none';

    this.getNode().append(this.serverErrorView.getNode());
  }

  public setServerError(message: string | null): void {
    if (message) {
      this.serverErrorView.getNode().textContent = message;
      this.serverErrorView.getNode().style.display = 'block';
    } else {
      this.serverErrorView.getNode().textContent = '';
      this.serverErrorView.getNode().style.display = 'none';
    }
  }

  public getServerError(): HTMLDivElement {
    return this.serverErrorView.getNode();
  }
}

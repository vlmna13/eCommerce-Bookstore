import BaseComponent from '../shared/base-component';
import HeaderView from '../view/main/header/header.view';

export default class MainPage {
  private mainPage: BaseComponent<'div'>;
  private header: HeaderView;

  constructor() {
    this.mainPage = new BaseComponent({
      tag: 'div',
      className: ['main-container'],
    });

    this.header = new HeaderView();

    this.render();
  }

  public showPage(): void {
    document.body.append(this.mainPage.getNode());
    document.body.prepend(this.header.getNode());
  }

  public destroy(): void {
    this.mainPage.destroy();
    this.header.destroy();
  }

  private render(): void {
    this.mainPage.getNode().append(this.header.getNode());
  }
}

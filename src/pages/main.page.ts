import RecommendedListComponent from '../components/main/recommended-list.component';
import BaseComponent from '../shared/base-component';
import HeaderView from '../view/main/header/header.view';

export default class MainPage {
  private mainPage: BaseComponent<'div'>;
  private header: HeaderView;
  private main: RecommendedListComponent;

  constructor() {
    this.mainPage = new BaseComponent({
      tag: 'div',
      className: ['main-container'],
    });

    this.header = new HeaderView();
    this.main = new RecommendedListComponent();

    this.render();
  }

  public showPage(): void {
    document.body.innerHTML = '';
    document.body.append(this.header.getNode());
    document.body.append(this.mainPage.getNode());
    void this.main.render();
    this.mainPage.getNode().append(this.main.view.getNode());
  }

  public destroy(): void {
    this.mainPage.destroy();
    this.header.destroy();
  }

  private render(): void {
    this.mainPage.getNode().append(this.header.getNode());
  }
}

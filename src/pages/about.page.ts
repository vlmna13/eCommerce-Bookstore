import HeaderView from '../view/main/header/header.view';
import { AboutView } from '../view/about/about.view';

export default class AboutPage {
  private header: HeaderView;
  private aboutView: AboutView;

  constructor() {
    this.header = HeaderView.getInstance();
    this.aboutView = new AboutView();
  }

  public showPage(): void {
    document.body.append(this.header.getNode());
    document.body.append(this.aboutView.getNode());
  }

  public destroy(): void {
    this.aboutView.getNode().remove();
    this.header.destroy();
  }
}

import './header.css';
import BaseComponent from '../../../shared/base-component';
import NavigationView from './navigation.view';
import LogoComponent from '../../../components/main/header/logo.component';

export default class HeaderView extends BaseComponent<'header'> {
  private static instance: HeaderView;
  private navigation: NavigationView;
  private logo: LogoComponent;

  constructor() {
    super({
      tag: 'header',
      className: ['header'],
    });

    this.navigation = new NavigationView();
    this.logo = new LogoComponent();

    this.render();
    if (!HeaderView.instance) {
      HeaderView.instance = this;
    }
  }

  public static getInstance(): HeaderView {
    return this.instance;
  }

  private render(): void {
    this.getNode().append(this.logo.logoView.getNode());
    this.getNode().append(this.navigation.getNode());
  }
}

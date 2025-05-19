import './header.css';
import BaseComponent from '../../../shared/base-component';
import NavigationView from './navigation.view';
import LogoComponent from '../../../components/main/header/logo.component';

export default class HeaderView extends BaseComponent<'header'> {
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
  }

  private render(): void {
    this.getNode().append(this.logo.logoView.getNode());
    this.getNode().append(this.navigation.getNode());
  }
}

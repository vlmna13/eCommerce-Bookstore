import './header.css';
import BaseComponent from '../../../shared/base-component';
import NavigationView from './navigation.view';
import LogoComponent from '../../../components/main/header/logo.component';
import AppRouter from '../../../shared/app-router';
import UserProfilePage from '../../../pages/user-profile.page';
import MainPage from '../../../pages/main.page';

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
      globalThis.addEventListener('hashchange', () =>
        HeaderView.showOnPageChange()
      );
    }
  }

  public static getInstance(): HeaderView {
    return this.instance;
  }

  public static showOnPageChange(): void {
    const hash = globalThis.location.hash.slice(1);
    if (hash === '/main' || hash === '/user') {
      const page = AppRouter.getCurrentRoute(hash);
      if (page instanceof UserProfilePage || page instanceof MainPage) {
        page.rerenderHeader();
      }
    }
  }

  private render(): void {
    this.getNode().append(this.logo.logoView.getNode());
    this.getNode().append(this.navigation.getNode());
  }
}

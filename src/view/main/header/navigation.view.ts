import AboutUsBtnComponent from '../../../components/main/header/about-us-btn.component';
import BagComponent from '../../../components/main/header/bag.component';
import CatalogBtnComponent from '../../../components/main/header/catalog-btn.component';
import LoginBtnComponent from '../../../components/main/header/login-btn.component';
import LogoutBtnComponent from '../../../components/main/header/logout-btn.component';
import ProfileBtnComponent from '../../../components/main/header/profile-btn.component';
import RegistrationBtnComponent from '../../../components/main/header/registration-btn.component';
import BaseComponent from '../../../shared/base-component';
import WelcomeMessageView from './welcome-message.view';

export default class NavigationView extends BaseComponent<'nav'> {
  private static instance: NavigationView;
  public loginBtn: LoginBtnComponent;
  public welcomeMessage: WelcomeMessageView;
  private registrationBtn: RegistrationBtnComponent;
  private bag: BagComponent;
  private catalogBtn: CatalogBtnComponent;
  private aboutUsBtn: AboutUsBtnComponent;
  private profileBtn: ProfileBtnComponent;
  private logoutBtn: LogoutBtnComponent;

  constructor() {
    super({
      tag: 'nav',
      className: ['navigation-bar'],
    });

    this.loginBtn = new LoginBtnComponent();
    this.registrationBtn = new RegistrationBtnComponent();
    this.bag = new BagComponent();
    this.catalogBtn = new CatalogBtnComponent();
    this.aboutUsBtn = new AboutUsBtnComponent();
    this.profileBtn = new ProfileBtnComponent();
    this.logoutBtn = new LogoutBtnComponent();
    this.welcomeMessage = new WelcomeMessageView();

    NavigationView.instance = this;
    this.render();
  }

  public static getInstance(): NavigationView {
    if (!NavigationView.instance) {
      NavigationView.instance = new NavigationView();
    }

    return NavigationView.instance;
  }

  public toggleBtnsForAuthorizedUser(isAuthorized: boolean): void {
    if (isAuthorized) {
      this.loginBtn.loginBtnView.hide();
      this.registrationBtn.registrationBtnView.hide();
      this.profileBtn.profileBtnView.show();
      this.logoutBtn.logoutBtnView.show();
      this.welcomeMessage.show();
    }

    if (!isAuthorized) {
      this.loginBtn.loginBtnView.show();
      this.registrationBtn.registrationBtnView.show();
      this.profileBtn.profileBtnView.hide();
      this.logoutBtn.logoutBtnView.hide();
      this.welcomeMessage.hide();
    }
  }

  private render(): void {
    this.getNode().append(this.loginBtn.loginBtnView.getNode());
    this.getNode().append(this.registrationBtn.registrationBtnView.getNode());
    this.getNode().append(this.profileBtn.profileBtnView.getNode());
    this.getNode().append(this.logoutBtn.logoutBtnView.getNode());
    this.getNode().append(this.catalogBtn.catalogBtnView.getNode());
    this.getNode().append(this.aboutUsBtn.aboutUsBtnView.getNode());
    this.getNode().append(this.bag.bagView.getNode());
    this.getNode().append(this.welcomeMessage.getNode());
  }
}

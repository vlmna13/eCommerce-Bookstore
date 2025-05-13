import AboutUsBtnComponent from '../../../components/main/header/about-us-btn.component';
import BagComponent from '../../../components/main/header/bag.component';
import CatalogBtnComponent from '../../../components/main/header/catalog-btn.component';
import LoginBtnComponent from '../../../components/main/header/login-btn.component';
import ProfileBtnComponent from '../../../components/main/header/profile-btn.component';
import RegistrationBtnComponent from '../../../components/main/header/registration-btn.component';
import BaseComponent from '../../../shared/base-component';

export default class NavigationView extends BaseComponent<'nav'> {
  public loginBtn: LoginBtnComponent;
  private registrationBtn: RegistrationBtnComponent;
  private bag: BagComponent;
  private catalogBtn: CatalogBtnComponent;
  private aboutUsBtn: AboutUsBtnComponent;
  private profileBtn: ProfileBtnComponent;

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

    this.render();
  }

  private render(): void {
    this.getNode().append(this.loginBtn.loginBtnView.getNode());
    this.getNode().append(this.registrationBtn.registrationBtnView.getNode());
    this.getNode().append(this.bag.bagView.getNode());
    this.getNode().append(this.catalogBtn.catalogBtnView.getNode());
    this.getNode().append(this.aboutUsBtn.aboutUsBtnView.getNode());
    this.getNode().append(this.profileBtn.profileBtnView.getNode());
  }
}

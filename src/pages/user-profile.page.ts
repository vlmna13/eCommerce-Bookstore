import HeaderView from '../view/main/header/header.view';
import BaseComponent from '../shared/base-component';
import UserProfileView from '../view/user-profile-page/user-profile.view';

export default class UserProfilePage {
  private userPage: BaseComponent<'div'>;
  private header: HeaderView;
  private userProfileView: UserProfileView;

  constructor() {
    this.userPage = new BaseComponent({
      tag: 'div',
      className: ['user-page-container'],
    });

    this.header = HeaderView.getInstance();
    this.userProfileView = new UserProfileView();

    this.render();
  }

  public showPage(): void {
    document.body.append(this.userPage.getNode());
    document.body.prepend(this.header.getNode());
  }

  public destroy(): void {
    this.userPage.destroy();
    this.header.destroy();
  }

  private render(): void {
    this.userPage.getNode().append(this.header.getNode());
    this.userPage.getNode().append(this.userProfileView.getNode());
  }
}

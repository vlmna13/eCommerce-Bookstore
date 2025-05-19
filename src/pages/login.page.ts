import HeaderView from '../shared/auth-header';
import { LoginMainComponent } from '../components/login-page/login-main.component';

export class LoginPageComponent {
  private headerView: HeaderView;
  private mainComponent: LoginMainComponent;

  constructor() {
    this.headerView = new HeaderView();
    this.mainComponent = new LoginMainComponent();
  }

  public showPage(): void {
    document.body.append(this.headerView.getNode());
    document.body.append(this.mainComponent.getNode());
  }

  public destroy(): void {
    this.headerView.destroy();
    this.mainComponent.destroy();
  }
}

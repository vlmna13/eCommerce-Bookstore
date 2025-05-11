import BaseComponent from '../shared/base-component';
import { LoginFormComponent } from '../components/login-page/login-form.component';

export class LoginPageComponent extends BaseComponent<'main'> {
  constructor() {
    super({
      tag: 'main',
      className: ['login-page'],
    });
    new LoginFormComponent(this.getNode());
  }

  public showPage(): void {
    document.body.append(this.getNode());
  }

  public destroyPage(): void {
    this.getNode().remove();
  }
}

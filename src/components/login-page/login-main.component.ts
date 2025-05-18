import BaseComponent from '../../shared/base-component';
import { LoginFormComponent } from '../../components/login-page/login-form.component';
import './login-form.css';
export class LoginMainComponent extends BaseComponent<'main'> {
  constructor() {
    super({
      tag: 'main',
      className: ['login-page'],
    });

    new LoginFormComponent(this.getNode());
  }
}

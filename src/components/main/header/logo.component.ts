import LogoService from '../../../service/main/header/logo.service';
import LogoView from '../../../view/main/header/logo.view';

export default class LogoComponent {
  public logoView: LogoView;

  constructor() {
    this.logoView = new LogoView();
    new LogoService(this.logoView);
  }
}

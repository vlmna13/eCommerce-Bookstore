import LogoComponent from '../../components/main/header/logo.component';
import BaseComponent from '../../shared/base-component';

export default class HeaderView extends BaseComponent<'header'> {
  private logo: LogoComponent;

  constructor() {
    super({
      tag: 'header',
      className: ['registration-header'],
    });
    this.logo = new LogoComponent();

    this.render();
  }

  private render(): void {
    this.getNode().append(this.logo.logoView.getNode());
  }
}

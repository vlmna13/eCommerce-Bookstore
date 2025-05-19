import BaseComponent from '../../../shared/base-component';
import User from '../../../shared/commerce-tools/user';

export default class WelcomeMessageView extends BaseComponent<'div'> {
  constructor() {
    super({
      tag: 'div',
      className: ['welcome-msg', 'hidden'],
    });
  }

  public show(): void {
    this.getNode().classList.remove('hidden');
    this.getNode().textContent = `Welcome, ${User.getInstance().firstName}!`;
  }

  public hide(): void {
    this.getNode().classList.add('hidden');
    this.getNode().textContent = '';
  }
}

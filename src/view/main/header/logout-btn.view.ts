import BaseComponent from '../../../shared/base-component';

export default class LogoutBtnView extends BaseComponent<'button'> {
  constructor() {
    super({
      tag: 'button',
      className: ['logout-btn'],
      content: 'Logout',
    });

    this.getNode().classList.add('hidden');
  }

  public show(): void {
    this.getNode().classList.remove('hidden');
  }

  public hide(): void {
    this.getNode().classList.add('hidden');
  }
}

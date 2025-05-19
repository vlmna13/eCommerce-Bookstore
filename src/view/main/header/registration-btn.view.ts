import BaseComponent from '../../../shared/base-component';

export default class RegistrationBtnView extends BaseComponent<'button'> {
  constructor() {
    super({
      tag: 'button',
      className: ['registration-btn'],
      content: 'Register',
    });
  }

  public show(): void {
    this.getNode().classList.remove('hidden');
  }

  public hide(): void {
    this.getNode().classList.add('hidden');
  }
}

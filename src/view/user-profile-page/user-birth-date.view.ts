import BaseComponent from '../../shared/base-component';

export default class UserBirthDateView extends BaseComponent<'div'> {
  public userName: BaseComponent<'div'>;

  constructor(parent: HTMLElement) {
    super({
      parentNode: parent,
      tag: 'div',
      className: ['info-container'],
    });

    new BaseComponent({
      parentNode: this.getNode(),
      tag: 'div',
      className: ['info-title'],
      content: 'Date of Birth:',
    });

    this.userName = new BaseComponent({
      parentNode: this.getNode(),
      tag: 'div',
      className: ['user-info'],
    });
  }
}

import BaseComponent from '../../shared/base-component';

export default class DefaultShippingAddressView extends BaseComponent<'div'> {
  public address: BaseComponent<'div'>;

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
      content: 'Default Shipping Address:',
    });

    this.address = new BaseComponent({
      parentNode: this.getNode(),
      tag: 'div',
      className: ['user-info'],
    });
  }
}

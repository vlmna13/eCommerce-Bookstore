import BaseComponent from '../../../shared/base-component';

export default class EditAddressesBtnView extends BaseComponent<'button'> {
  constructor(routeFunction: () => void) {
    super({
      tag: 'button',
      className: ['edit-addresses-btn', 'btn'],
      content: 'Edit addresses',
    });

    this.getNode().addEventListener('click', () => routeFunction());
  }
}

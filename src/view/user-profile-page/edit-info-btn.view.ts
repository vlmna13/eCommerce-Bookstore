import BaseComponent from '../../shared/base-component';

export default class EditInfoBtnView extends BaseComponent<'button'> {
  constructor(parent: HTMLElement) {
    super({
      parentNode: parent,
      tag: 'button',
      className: ['edit-btn', 'btn'],
      content: 'Edit',
    });
  }
}

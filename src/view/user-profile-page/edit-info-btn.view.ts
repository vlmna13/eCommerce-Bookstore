import BaseComponent from '../../shared/base-component';

export default class EditInfoBtnView extends BaseComponent<'button'> {
  constructor() {
    super({
      tag: 'button',
      className: ['edit-btn', 'btn'],
      content: 'Edit',
    });
  }
}

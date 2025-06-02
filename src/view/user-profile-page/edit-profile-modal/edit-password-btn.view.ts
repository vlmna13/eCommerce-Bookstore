import BaseComponent from '../../../shared/base-component';

export default class EditPasswordBtnView extends BaseComponent<'button'> {
  constructor(renderFunction: () => void) {
    super({
      tag: 'button',
      className: ['edit-password-btn', 'btn'],
      content: 'Edit password',
    });

    this.getNode().addEventListener('click', () => {
      renderFunction();
    });
  }
}

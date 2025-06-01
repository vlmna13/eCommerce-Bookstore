import BaseComponent from '../../../shared/base-component';
import type EditModalContainerView from './edit-modal-container.view';

export default class ReturnBtnView extends BaseComponent<'button'> {
  constructor(editModalContainer: EditModalContainerView) {
    super({
      tag: 'button',
      className: ['edit-return-btn', 'btn'],
      content: 'Return',
    });

    this.getNode().addEventListener('click', () => {
      editModalContainer.editModal.getNode().textContent = '';
      editModalContainer.render();
      this.destroy();
    });
  }
}

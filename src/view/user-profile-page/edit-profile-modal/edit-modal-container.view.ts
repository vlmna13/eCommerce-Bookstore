import CloseModalBtnComponent from '../../../components/user-profile-page/edit-profile-modal/close-modal-btn.component';
import BaseComponent from '../../../shared/base-component';

export default class EditModalContainerView extends BaseComponent<'div'> {
  public editModal: BaseComponent<'div'>;

  constructor() {
    super({
      tag: 'div',
      className: ['edit-modal-container'],
    });

    this.editModal = new BaseComponent({
      parentNode: this.getNode(),
      tag: 'div',
      className: ['edit-modal'],
    });

    this.editModal
      .getNode()
      .append(new CloseModalBtnComponent(this).btn.getNode());
  }

  public show(): void {
    document.body.append(this.getNode());
  }
}

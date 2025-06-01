import './action-response-message.style.css';
import BaseComponent from '../../base-component';

export default class ActionResponseMessageView extends BaseComponent<'div'> {
  constructor(message: string) {
    super({
      tag: 'div',
      className: ['response-message'],
      content: message,
    });
  }

  public showPositive(): void {
    this.getNode().classList.add('positive');
    document.body.append(this.getNode());

    setTimeout(() => {
      this.getNode().classList.remove('positive');
      this.destroy();
    }, 2000);
  }

  public showNegative(): void {
    this.getNode().classList.add('negative');
    document.body.append(this.getNode());

    setTimeout(() => {
      this.getNode().classList.remove('negative');
      this.destroy();
    }, 2000);
  }
}

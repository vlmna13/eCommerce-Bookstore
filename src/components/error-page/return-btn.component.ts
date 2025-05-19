import ReturnBtnService from '../../service/error-page/return-btn.service';
import ReturnBtnView from '../../view/error-page/return-btn.view';

export default class ReturnBtnComponent {
  public returnBtnView: ReturnBtnView;

  constructor(container: HTMLDivElement) {
    this.returnBtnView = new ReturnBtnView(container);
    new ReturnBtnService(this.returnBtnView);
  }
}

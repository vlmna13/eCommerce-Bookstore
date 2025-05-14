import BagService from '../../../service/main/header/bag.service';
import BagView from '../../../view/main/header/bag.view';

export default class BagComponent {
  public bagView: BagView;

  constructor() {
    this.bagView = new BagView();
    new BagService(this.bagView);
  }
}

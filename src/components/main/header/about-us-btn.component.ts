import AboutUsBtnService from '../../../service/main/header/about-us-btn.service';
import AboutUsBtnView from '../../../view/main/header/about-us-btn.view';

export default class AboutUsBtnComponent {
  public aboutUsBtnView: AboutUsBtnView;

  constructor() {
    this.aboutUsBtnView = new AboutUsBtnView();
    new AboutUsBtnService(this.aboutUsBtnView);
  }
}

import type AboutUsBtnView from '../../../view/main/header/about-us-btn.view';

export default class AboutUsBtnService {
  constructor(aboutUsBtn: AboutUsBtnView) {
    aboutUsBtn
      .getNode()
      .addEventListener('click', () => console.log('Open About Us Page'));
  }
}

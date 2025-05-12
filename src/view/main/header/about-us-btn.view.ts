import BaseComponent from '../../../shared/base-component';

export default class AboutUsBtnView extends BaseComponent<'button'> {
  constructor() {
    super({
      tag: 'button',
      className: ['about-us-btn'],
      content: 'About Us',
    });
  }
}

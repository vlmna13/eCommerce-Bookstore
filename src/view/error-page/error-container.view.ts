import './error-page.style.css';
import ReturnBtnComponent from '../../components/error-page/return-btn.component';
import BaseComponent from '../../shared/base-component';
import ErrorPictureView from './error-picture.view';
import ErrorTextView from './error-text.view';

export default class ErrorContainerView extends BaseComponent<'div'> {
  constructor(errorPage: BaseComponent<'div'>) {
    super({
      tag: 'div',
      parentNode: errorPage.getNode(),
      className: ['error-container'],
    });

    new ReturnBtnComponent(this.getNode());
    new ErrorPictureView(this.getNode());
    new ErrorTextView(this.getNode());
  }
}

import BaseComponent from '../../shared/base-component';

export class BackButtonView extends BaseComponent<'div'> {
  private button: BaseComponent<'button'>;
  constructor() {
    super({
      tag: 'div',
      className: ['back-button-container'],
    });

    this.button = new BaseComponent<'button'>({
      parentNode: this.getNode(),
      tag: 'button',
      className: ['back-button'],
      content: 'Back',
    });
  }

  public handleButtonClick(): void {
    this.button.getNode().addEventListener('click', () => {
      history.back();
    });
  }
}

import BaseComponent from '../../shared/base-component';

export default class TitleView extends BaseComponent<'h2'> {
  constructor() {
    super({ tag: 'h2', className: ['catalog-title'] });
  }

  public setTitle(title: string): void {
    this.getNode().textContent = title;
  }
}

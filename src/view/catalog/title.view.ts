import BaseComponent from '../../shared/base-component';
import './style.css';

export default class TitleComponentView extends BaseComponent<'h2'> {
  private title: string = '';
  constructor() {
    super({
      tag: 'h2',
      className: ['catalog-title'],
      content: 'books',
    });
    this.setTitle('books');
  }

  public setTitle(title: string): void {
    this.title = title;
    this.getNode().textContent = this.title;
  }
}

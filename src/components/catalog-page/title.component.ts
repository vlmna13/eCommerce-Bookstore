import TitleComponentView from '../../view/catalog/catalog-title.view';

export class TitleComponent {
  public view: TitleComponentView;
  constructor() {
    this.view = new TitleComponentView();
  }

  public show(parent: HTMLElement): void {
    parent.append(this.view.getNode());
  }

  public setTitle(title: string): void {
    this.view.setTitle(title);
  }
}

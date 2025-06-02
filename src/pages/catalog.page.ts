import CatalogComponent from '..//components/catalog-page/catalog.component';
import HeaderView from '../view/main/header/header.view';

export default class CatalogPage {
  private controller: CatalogComponent | null = null;
  private header: HeaderView;

  constructor() {
    this.header = HeaderView.getInstance();
  }

  public showPage(): void {
    this.controller = new CatalogComponent();
    document.body.append(this.header.getNode());
    document.body.append(this.controller.getNode());
  }

  public destroy(): void {
    if (this.controller) {
      this.controller.getNode().remove();
      this.controller = null;
    }

    this.header.destroy();
  }
}

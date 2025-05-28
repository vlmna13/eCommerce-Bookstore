import CatalogComponent from '..//components/catalog-page/catalog.component';

export default class CatalogPage {
  private controller: CatalogComponent | null = null;

  public showPage(): void {
    this.controller = new CatalogComponent();
    document.body.append(this.controller.getNode());
  }

  public destroy(): void {
    if (this.controller) {
      this.controller.getNode().remove();
      this.controller = null;
    }
  }
}

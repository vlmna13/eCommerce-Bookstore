import RecommendedService from '../../service/main/recomended.service';
import RecommendedCardView from '../../view/main/recomended-card.view';
import BaseComponent from '../../shared/base-component';

export default class RecommendedListComponent {
  public view: BaseComponent<'main'>;

  constructor() {
    this.view = new BaseComponent({ tag: 'main', className: ['main-page'] });
  }

  public async render(): Promise<void> {
    this.view.getNode().innerHTML = '';
    const sectionTitle = new BaseComponent({
      tag: 'h2',
      className: ['recommended-section-title'],
      content: 'Developers recommend:',
    });
    this.view.getNode().append(sectionTitle.getNode());

    try {
      const products = await RecommendedService.getRecommendedBooks();
      if (products.length === 0) {
        this.showError();
        return;
      }
      products.forEach((product) => {
        const card = new RecommendedCardView(product);
        this.view.getNode().append(card.getNode());
      });
    } catch {
      this.showError();
    }
  }

  private showError(): void {
    this.view.getNode().textContent = 'Here could be your advertisement';
  }
}

import BaseComponent from '../../shared/base-component';
import '../../view/catalog/catalog-style.css';
export type PaginationChangeHandler = (page: number) => void;

export default class PaginationComponent extends BaseComponent<'div'> {
  private onChange: PaginationChangeHandler;
  private currentPage = 1;

  constructor(onChange: PaginationChangeHandler) {
    super({ tag: 'div', className: ['catalog-pagination'] });
    this.onChange = onChange;
  }

  public render(currentPage: number, totalPages: number): void {
    this.currentPage = currentPage;
    let child = this.getNode().firstChild;
    while (child) {
      const next = child.nextSibling;
      child.remove();
      child = next;
    }

    if (totalPages <= 1) return;

    for (let i = 1; i <= totalPages; i++) {
      const btn = new BaseComponent<'button'>({
        tag: 'button',
        className: [
          'catalog-pagination-btn',
          ...(i === this.currentPage ? ['active'] : []),
        ],
        content: i.toString(),
      });
      btn.getNode().type = 'button';
      btn.getNode().addEventListener('click', () => {
        if (i !== this.currentPage) this.onChange(i);
      });
      this.getNode().append(btn.getNode());
    }
  }
}

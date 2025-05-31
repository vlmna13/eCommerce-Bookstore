import BaseComponent from '../../shared/base-component';
import './catalog-style.css';

export type SortDirection = 'asc' | 'desc' | null;
export type SortChangeHandler = (direction: SortDirection) => void;

export default class SortToggleView extends BaseComponent<'div'> {
  private direction: SortDirection = null;
  private ascButton: BaseComponent<'button'>;
  private descButton: BaseComponent<'button'>;
  private handler: SortChangeHandler;

  constructor(label: string, onChange: SortChangeHandler) {
    super({ tag: 'div', className: ['catalog-sort-view'] });
    this.handler = onChange;

    const title = new BaseComponent({
      tag: 'h3',
      className: ['catalog-sort-title'],
      content: `Sort by ${label}:`,
    });

    const btnLabel = new BaseComponent({
      tag: 'span',
      className: ['catalog-sort-label'],
      content: label,
    });

    this.ascButton = new BaseComponent({
      tag: 'button',
      className: ['catalog-sort-title-btn'],
      content: '▲',
    });
    this.ascButton.getNode().type = 'button';
    this.ascButton.getNode().addEventListener('click', () => {
      this.setValue(this.direction === 'asc' ? null : 'asc');
      this.handler(this.direction);
    });

    this.descButton = new BaseComponent({
      tag: 'button',
      className: ['catalog-sort-title-btn'],
      content: '▼',
    });
    this.descButton.getNode().type = 'button';
    this.descButton.getNode().addEventListener('click', () => {
      this.setValue(this.direction === 'desc' ? null : 'desc');
      this.handler(this.direction);
    });

    const btns = new BaseComponent({
      tag: 'span',
      className: ['catalog-sort-btns'],
    });
    // btns.getNode().style.display = 'inline-flex';
    // btns.getNode().style.gap = '4px';
    btns.getNode().append(this.ascButton.getNode(), this.descButton.getNode());

    this.getNode().append(title.getNode(), btnLabel.getNode(), btns.getNode());

    this.setValue(null);
  }

  public setValue(direction: SortDirection): void {
    this.direction = direction;
    this.ascButton.getNode().classList.toggle('active', direction === 'asc');
    this.descButton.getNode().classList.toggle('active', direction === 'desc');
  }

  public getDirection(): SortDirection {
    return this.direction;
  }
}

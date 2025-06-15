import type { LineItem } from '@commercetools/platform-sdk';

class BasketIndicatorView {
  private node: SVGTextElement;

  constructor() {
    const indicator = document.createElementNS(
      'http://www.w3.org/2000/svg',
      'text'
    );
    indicator.setAttribute('fill', 'black');
    this.node = indicator;
    this.node.classList.add('indicator', 'hidden');
    this.initialTextPosition();
  }

  public updateIndicator(items: LineItem[]): void {
    if (items.length === 0) {
      this.node.classList.add('hidden');
    } else if (items.length > 9) {
      this.node.textContent = '9+';
      this.node.classList.remove('hidden');
      this.centerText();
    } else {
      this.node.textContent = `${items.length}`;
      this.initialTextPosition();
      this.node.classList.remove('hidden');
    }
  }

  public getNode(): SVGTextElement {
    return this.node;
  }

  private initialTextPosition(): void {
    this.node.setAttribute('x', '5');
    this.node.setAttribute('y', '13');
  }

  private centerText(): void {
    this.node.setAttribute('x', '2');
    this.node.setAttribute('y', '13');
  }
}

export const basketIndicator = new BasketIndicatorView();

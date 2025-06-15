import { basketIndicator } from './basket-indicator.view';

export default class BagView {
  private node: SVGElement;

  constructor() {
    this.node = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    this.node.setAttribute('height', '24');
    this.node.setAttribute('width', '24');
    this.node.setAttribute('fill', 'currentColor');
    this.node.setAttribute('viewBox', '0 0 16 16');
    this.node.classList.add('bag');
    this.node.append(basketIndicator.getNode());

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute(
      'd',
      'M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1m3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z'
    );

    this.node.append(path);
  }

  public getNode(): SVGElement {
    return this.node;
  }

  public destroy(): void {
    this.node.remove();
  }

  public setColor(color: string): void {
    this.node.setAttribute('fill', color);
  }
}

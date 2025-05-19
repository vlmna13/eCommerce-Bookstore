export default class ProfileBtnView {
  private node: SVGElement;

  constructor() {
    this.node = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    this.node.setAttribute('height', '24');
    this.node.setAttribute('width', '24');
    this.node.setAttribute('fill', 'currentColor');
    this.node.setAttribute('viewBox', '0 0 16 16');
    this.node.classList.add('profile-icon', 'hidden');

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0');

    const pathEvenodd = document.createElementNS(
      'http://www.w3.org/2000/svg',
      'path'
    );
    pathEvenodd.setAttribute('fill-rule', 'evenodd');
    pathEvenodd.setAttribute(
      'd',
      'M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1'
    );

    this.node.append(path);
    this.node.append(pathEvenodd);
  }

  public getNode(): SVGElement {
    return this.node;
  }

  public destroy(): void {
    this.node.remove();
  }

  public show(): void {
    this.getNode().classList.remove('hidden');
  }

  public hide(): void {
    this.getNode().classList.add('hidden');
  }
}

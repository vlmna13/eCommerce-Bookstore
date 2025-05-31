export default class ProductBtnModalView {
  private btnModal: SVGElement;

  constructor() {
    this.btnModal = document.createElementNS(
      'http://www.w3.org/2000/svg',
      'svg'
    );
    this.btnModal.setAttribute('width', '40');
    this.btnModal.setAttribute('height', '40');
    this.btnModal.setAttribute('viewBox', '0 0 40 40');
    this.btnModal.classList.add('modal-close-button');

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M30 10L10 30');
    const pathLeft = document.createElementNS(
      'http://www.w3.org/2000/svg',
      'path'
    );
    pathLeft.setAttribute('d', 'M10 10L30 30');

    this.btnModal.append(path);
    this.btnModal.append(pathLeft);
  }
  public getNode(): SVGElement {
    return this.btnModal;
  }
}

import BaseComponent from '../../shared/base-component';

export class FooterView extends BaseComponent<'footer'> {
  constructor() {
    super({
      tag: 'footer',
      className: ['about-footer'],
    });

    const link = new BaseComponent<'a'>({
      tag: 'a',
      className: ['footer-img-link'],
    });
    link.getNode().setAttribute('href', 'https://rs.school/');
    link.getNode().setAttribute('target', '_blank');

    const img = new BaseComponent<'img'>({
      tag: 'img',
      className: ['footer-img'],
    });
    img.getNode().setAttribute('src', './rs-school-logo.svg');
    img.getNode().setAttribute('alt', 'rsschool');

    link.getNode().append(img.getNode());

    const rights = new BaseComponent<'span'>({
      tag: 'span',
      className: ['footer-rights'],
      content: '2025 All rights reserved',
    });

    this.getNode().append(link.getNode(), rights.getNode());
  }
}

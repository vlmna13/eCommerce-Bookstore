import BaseComponent from '../../shared/base-component';
import './catalog-style.css';

export type Breadcrumb = {
  label: string;
  onClick?: () => void;
};

export default class BreadcrumbsView extends BaseComponent<'nav'> {
  constructor() {
    super({ tag: 'nav', className: ['catalog-breadcrumbs'] });
  }

  public setCrumbs(crumbs: Breadcrumb[]): void {
    const node = this.getNode();
    while (node.firstChild) node.firstChild.remove();

    crumbs.forEach((crumb, index) => {
      const crumbComponent = new BaseComponent<'span'>({
        tag: 'span',
        className: [
          'catalog-breadcrumb-link',
          index === crumbs.length - 1 ? 'catalog-breadcrumb-active' : '',
        ].filter(Boolean),
        content: crumb.label,
      });

      if (crumb.onClick) {
        crumbComponent.getNode().addEventListener('click', crumb.onClick);
      }

      node.append(crumbComponent.getNode());

      if (index < crumbs.length - 1) {
        const divider = new BaseComponent<'span'>({
          tag: 'span',
          className: ['catalog-breadcrumb-divider'],
          content: ' / ',
        });
        node.append(divider.getNode());
      }
    });
  }
}

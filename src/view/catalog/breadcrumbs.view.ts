import BaseComponent from '../../shared/base-component';
import './style.css';

export default class BreadcrumbsView extends BaseComponent<'nav'> {
  constructor() {
    super({
      tag: 'nav',
      className: ['breadcrumbs'],
    });
  }

  public setCrumbs(crumbs: { label: string; onClick?: () => void }[]): void {
    const node = this.getNode();
    while (node.firstChild) {
      node.firstChild.remove();
    }

    crumbs.forEach((crumb, index) => {
      const crumbComponent = new BaseComponent<'span'>({
        tag: 'span',
        className: crumb.onClick ? ['breadcrumb-link'] : [],
        content: crumb.label,
      });

      if (crumb.onClick) {
        crumbComponent.getNode().addEventListener('click', () => {
          console.log('Native click event for crumb:', crumb.label);
          crumb.onClick?.();
        });
        console.log(`Added click handler for crumb: ${crumb.label}`);
      }

      node.append(crumbComponent.getNode());

      if (index < crumbs.length - 1) {
        const divider = new BaseComponent<'span'>({
          tag: 'span',
          className: [],
          content: ' / ',
        });
        node.append(divider.getNode());
      }
    });
  }
}

import BreadcrumbsView, {
  type Breadcrumb,
} from '../../../view/catalog/breadcrumbs.view';

describe('BreadcrumbsView', () => {
  const view = new BreadcrumbsView();
  const mockHandler = vi.fn();
  const breadcrumbs: Breadcrumb[] = [
    {
      label: 'PC parts',
      onClick: mockHandler,
    },
    {
      label: 'Soldering Materials',
    },
  ];

  it('should create breadcrumbs view with set tag and class', () => {
    expect(
      view.getNode().classList.contains('catalog-breadcrumbs')
    ).toBeTruthy();
    expect(view.getNode()).toBeInstanceOf(HTMLElement);
  });

  it('should set crumbs with setCrumbs method', () => {
    view.setCrumbs(breadcrumbs);

    const firstBreadcrumb = view.getNode().firstElementChild;

    expect(firstBreadcrumb).toBeInstanceOf(HTMLElement);
    expect(view.getNode().children.length).toBe(3);
    if (firstBreadcrumb instanceof HTMLElement) {
      firstBreadcrumb.click();
      expect(mockHandler).toHaveBeenCalled();
    }
  });
});

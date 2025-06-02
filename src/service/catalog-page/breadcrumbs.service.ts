import type { Breadcrumb } from '../../view/catalog/breadcrumbs.view';
import type { Category } from '@commercetools/platform-sdk';

export type Crumb = { label: string; category?: Category };

export function buildCategoryBreadcrumbs(
  crumbs: Crumb[],
  onCrumbClick: (slugs: string[]) => void
): Breadcrumb[] {
  return crumbs.map((crumb, index, array) => ({
    label: crumb.label,
    onClick:
      index < array.length - 1
        ? (): void => {
            const slugs = array
              .slice(1, index + 1)
              .map(
                (c) => c.category && c.category.slug && c.category.slug['en-US']
              )
              .filter((slug) => typeof slug === 'string');
            onCrumbClick(slugs);
          }
        : undefined,
  }));
}

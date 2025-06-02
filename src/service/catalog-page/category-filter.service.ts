export type CategoryFilterState = {
  categoryId?: string;
};

export default class CategoryFilterService {
  public static buildFilter({
    categoryId,
  }: CategoryFilterState): string | null {
    if (!categoryId) return null;
    return `categories.id:"${categoryId}"`;
  }
}

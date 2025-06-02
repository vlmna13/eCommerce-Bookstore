export type SortFilterState = {
  titleSortDirection?: 'asc' | 'desc' | null;
};

export default class SortFilterService {
  public static buildSort({ titleSortDirection }: SortFilterState): string[] {
    const sort: string[] = [];
    if (titleSortDirection) {
      sort.push(`name.en-US ${titleSortDirection}`);
    }
    return sort;
  }
}

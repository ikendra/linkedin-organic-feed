import { FilterStrategy } from '../../types';

export class FilterRegistry {
  private filters: FilterStrategy[] = [];

  register(filter: FilterStrategy): void {
    this.filters.push(filter);
  }

  getFilters(): FilterStrategy[] {
    return this.filters;
  }

  applyFilters(element: HTMLElement): void {
    if (element.hasAttribute('data-lof-processed')) return;

    for (const filter of this.filters) {
      if (filter.matches(element)) {
        filter.hide(element);
        element.setAttribute('data-lof-processed', 'true');
        break;
      }
    }

    element.setAttribute('data-lof-processed', 'true');
  }
}

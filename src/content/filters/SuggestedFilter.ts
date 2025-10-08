import { FilterStrategy } from '../../types';

export class SuggestedFilter implements FilterStrategy {
  readonly name = 'suggested';

  matches(element: HTMLElement): boolean {
    if (!element.hasAttribute('data-urn')) {
      return false;
    }

    const suggestedPatterns = ['Suggested', 'suggested', 'Sugerido', 'Suggéré', 'Vorgeschlagen'];
    const textContent = element.textContent || '';

    for (const pattern of suggestedPatterns) {
      if (textContent.includes(pattern)) {
        return true;
      }
    }

    return false;
  }

  hide(element: HTMLElement): void {
    element.setAttribute('data-lof-hidden', 'true');
  }
}

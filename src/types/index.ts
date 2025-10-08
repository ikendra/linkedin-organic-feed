export interface Settings {
  enabled: boolean;
}

export interface FilterStrategy {
  name: string;
  matches(element: HTMLElement): boolean;
  hide(element: HTMLElement): void;
}

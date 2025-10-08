import { SettingsManager } from '../storage/SettingsManager';
import { DOMObserver } from './DOMObserver';
import { FilterRegistry } from './filters/FilterRegistry';
import { SuggestedFilter } from './filters/SuggestedFilter';

class ContentScript {
  private settingsManager: SettingsManager;
  private filterRegistry: FilterRegistry;
  private observer: DOMObserver | null = null;
  private isEnabled = false;
  private styleElement: HTMLStyleElement | null = null;

  constructor() {
    this.settingsManager = new SettingsManager();
    this.filterRegistry = new FilterRegistry();
    this.setupFilters();
  }

  private setupFilters(): void {
    this.filterRegistry.register(new SuggestedFilter());
  }

  private injectHidingCSS(): void {
    if (this.styleElement) return;

    this.styleElement = document.createElement('style');
    this.styleElement.textContent = `[data-urn][data-lof-hidden] { display: none !important; }`;
    document.head.appendChild(this.styleElement);
  }

  private removeHidingCSS(): void {
    if (this.styleElement) {
      this.styleElement.remove();
      this.styleElement = null;
    }
  }

  async initialize(): Promise<void> {
    const settings = await this.settingsManager.getSettings();
    this.isEnabled = settings.enabled;

    if (this.isEnabled) {
      this.start();
    }

    this.settingsManager.onSettingsChanged((settings) => {
      this.isEnabled = settings.enabled;
      if (this.isEnabled) {
        this.start();
      } else {
        this.stop();
      }
    });
  }

  private start(): void {
    this.injectHidingCSS();
    this.applyFilters();
    this.observer = new DOMObserver('main', () => this.applyFilters());
    this.observer.start();
  }

  private stop(): void {
    if (this.observer) {
      this.observer.stop();
      this.observer = null;
    }
    this.removeHidingCSS();
    document.querySelectorAll('[data-lof-processed]').forEach(el => {
      el.removeAttribute('data-lof-processed');
      el.removeAttribute('data-lof-hidden');
    });
  }

  private applyFilters(): void {
    const posts = document.querySelectorAll('[data-urn]');
    posts.forEach((post) => {
      if (post instanceof HTMLElement) {
        this.filterRegistry.applyFilters(post);
      }
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new ContentScript().initialize();
  });
} else {
  new ContentScript().initialize();
}

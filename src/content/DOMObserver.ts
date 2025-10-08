export class DOMObserver {
  private observer: MutationObserver | null = null;
  private rafId: number | null = null;
  private pendingCallback = false;

  constructor(
    private targetSelector: string,
    private callback: () => void
  ) {}

  start(): void {
    const target = document.querySelector(this.targetSelector);
    if (!target) {
      console.warn(`DOMObserver: Target selector "${this.targetSelector}" not found`);
      return;
    }

    this.observer = new MutationObserver(() => {
      this.scheduledCallback();
    });

    this.observer.observe(target, {
      childList: true,
      subtree: true
    });
  }

  stop(): void {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }

    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.pendingCallback = false;
  }

  private scheduledCallback(): void {
    if (this.pendingCallback) {
      return;
    }

    this.pendingCallback = true;
    this.rafId = requestAnimationFrame(() => {
      this.callback();
      this.pendingCallback = false;
      this.rafId = null;
    });
  }
}

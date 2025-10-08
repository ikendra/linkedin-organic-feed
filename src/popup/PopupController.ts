import { SettingsManager } from '../storage/SettingsManager';

class PopupController {
  private settingsManager: SettingsManager;
  private toggleElement: HTMLInputElement | null = null;
  private statusElement: HTMLElement | null = null;

  constructor() {
    this.settingsManager = new SettingsManager();
  }

  async initialize(): Promise<void> {
    this.toggleElement = document.getElementById('enableToggle') as HTMLInputElement;
    this.statusElement = document.getElementById('status');

    if (!this.toggleElement || !this.statusElement) {
      if (this.statusElement) {
        this.statusElement.textContent = 'Error: UI elements not found';
      }
      return;
    }

    const settings = await this.settingsManager.getSettings();
    this.updateUI(settings.enabled);

    this.toggleElement.addEventListener('change', async () => {
      if (this.toggleElement) {
        const enabled = this.toggleElement.checked;
        await this.settingsManager.updateSettings({ enabled });
        this.updateUI(enabled);
      }
    });
  }

  private updateUI(enabled: boolean): void {
    if (this.toggleElement) {
      this.toggleElement.checked = enabled;
    }

    if (this.statusElement) {
      this.statusElement.textContent = enabled ? 'Filter Active' : 'Filter Disabled';
      if (enabled) {
        this.statusElement.classList.add('active');
      } else {
        this.statusElement.classList.remove('active');
      }
    }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new PopupController().initialize();
  });
} else {
  new PopupController().initialize();
}

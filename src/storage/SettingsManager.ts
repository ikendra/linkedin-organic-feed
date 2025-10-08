import { Settings } from '../types';

export class SettingsManager {
  private static readonly STORAGE_KEY = 'linkedinOrganicFeed';
  private static readonly DEFAULT_SETTINGS: Settings = {
    enabled: true
  };

  async getSettings(): Promise<Settings> {
    const result = await chrome.storage.sync.get(SettingsManager.STORAGE_KEY);
    return result[SettingsManager.STORAGE_KEY] || SettingsManager.DEFAULT_SETTINGS;
  }

  async updateSettings(settings: Partial<Settings>): Promise<void> {
    const current = await this.getSettings();
    const updated = { ...current, ...settings };
    await chrome.storage.sync.set({ [SettingsManager.STORAGE_KEY]: updated });
  }

  onSettingsChanged(callback: (settings: Settings) => void): void {
    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName === 'sync' && changes[SettingsManager.STORAGE_KEY]) {
        callback(changes[SettingsManager.STORAGE_KEY].newValue);
      }
    });
  }
}

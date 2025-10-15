import { Evidence, KriteriaConfig } from './types';

const STORAGE_KEYS = {
  DATA: 'evidence_data',
  KRITERIA_CONFIGS: 'kriteria_configs',
};

export const storage = {
  // Save data to localStorage
  saveData: (data: Evidence[]) => {
    try {
      localStorage.setItem(STORAGE_KEYS.DATA, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving data to localStorage:', error);
    }
  },

  // Load data from localStorage
  loadData: (): Evidence[] | null => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.DATA);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error loading data from localStorage:', error);
      return null;
    }
  },

  // Save kriteria configs
  saveKriteriaConfigs: (configs: KriteriaConfig[]) => {
    try {
      localStorage.setItem(STORAGE_KEYS.KRITERIA_CONFIGS, JSON.stringify(configs));
    } catch (error) {
      console.error('Error saving kriteria configs to localStorage:', error);
    }
  },

  // Load kriteria configs
  loadKriteriaConfigs: (): KriteriaConfig[] | null => {
    try {
      const configs = localStorage.getItem(STORAGE_KEYS.KRITERIA_CONFIGS);
      return configs ? JSON.parse(configs) : null;
    } catch (error) {
      console.error('Error loading kriteria configs from localStorage:', error);
      return null;
    }
  },

  // Clear all data
  clearAll: () => {
    try {
      localStorage.removeItem(STORAGE_KEYS.DATA);
      localStorage.removeItem(STORAGE_KEYS.KRITERIA_CONFIGS);
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  },
};

// Helper to convert file to base64
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to convert file to base64'));
      }
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

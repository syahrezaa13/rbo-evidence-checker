import { Evidence, KriteriaConfig } from '@/utils/types';

// API base URL
const API_BASE = '/api';

// Evidence CRUD operations
export const evidenceService = {
  // Get all evidence
  async getAll(): Promise<Evidence[]> {
    const response = await fetch(`${API_BASE}/evidence`);
    if (!response.ok) throw new Error('Failed to fetch evidence');
    return response.json();
  },

  // Get single evidence
  async getById(id: number): Promise<Evidence> {
    const response = await fetch(`${API_BASE}/evidence/${id}`);
    if (!response.ok) throw new Error('Failed to fetch evidence');
    return response.json();
  },

  // Create new evidence
  async create(evidence: Omit<Evidence, 'id'>): Promise<Evidence> {
    const response = await fetch(`${API_BASE}/evidence`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(evidence),
    });
    if (!response.ok) throw new Error('Failed to create evidence');
    return response.json();
  },

  // Update evidence
  async update(id: number, evidence: Partial<Evidence>): Promise<Evidence> {
    const response = await fetch(`${API_BASE}/evidence/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(evidence),
    });
    if (!response.ok) throw new Error('Failed to update evidence');
    return response.json();
  },

  // Delete evidence
  async delete(id: number): Promise<void> {
    const response = await fetch(`${API_BASE}/evidence/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete evidence');
  },

  // Upload file
  async uploadFile(file: File, evidenceId: number): Promise<{ url: string; fileName: string }> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('evidenceId', evidenceId.toString());

    const response = await fetch(`${API_BASE}/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to upload file');
    }

    return response.json();
  },
};

// Kriteria Config operations
export const kriteriaConfigService = {
  // Get all configs
  async getAll(): Promise<KriteriaConfig[]> {
    const response = await fetch(`${API_BASE}/kriteria-configs`);
    if (!response.ok) throw new Error('Failed to fetch configs');
    return response.json();
  },

  // Upsert config
  async upsert(config: KriteriaConfig): Promise<KriteriaConfig> {
    const response = await fetch(`${API_BASE}/kriteria-configs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(config),
    });
    if (!response.ok) throw new Error('Failed to save config');
    return response.json();
  },
};

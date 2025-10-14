'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import { Evidence, JenisProses, KriteriaConfig } from '@/utils/types';
import { exportToExcel, importFromExcel } from '@/utils/excel';

type Mode = 'guest' | 'admin';
interface EditingData extends Evidence {}

// API Service
const API_BASE = '/api';

const evidenceService = {
  async getAll(): Promise<Evidence[]> {
    const response = await fetch(`${API_BASE}/evidence`);
    if (!response.ok) throw new Error('Failed to fetch evidence');
    return response.json();
  },

  async create(evidence: Omit<Evidence, 'id'>): Promise<Evidence> {
    const response = await fetch(`${API_BASE}/evidence`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(evidence),
    });
    if (!response.ok) throw new Error('Failed to create evidence');
    return response.json();
  },

  async update(id: number, evidence: Partial<Evidence>): Promise<Evidence> {
    const response = await fetch(`${API_BASE}/evidence/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(evidence),
    });
    if (!response.ok) throw new Error('Failed to update evidence');
    return response.json();
  },

  async delete(id: number): Promise<void> {
    const response = await fetch(`${API_BASE}/evidence/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete evidence');
  },
};

const kriteriaConfigService = {
  async getAll(): Promise<KriteriaConfig[]> {
    const response = await fetch(`${API_BASE}/kriteria-configs`);
    if (!response.ok) throw new Error('Failed to fetch configs');
    return response.json();
  },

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

export default function DataTableDB() {
  const [mode, setMode] = useState<Mode>('guest');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingData, setEditingData] = useState<EditingData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState<{type: 'success' | 'error', message: string} | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [kriteriaConfigs, setKriteriaConfigs] = useState<KriteriaConfig[]>([]);
  const [data, setData] = useState<Evidence[]>([]);

  // Load data from API on mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [evidenceData, configsData] = await Promise.all([
        evidenceService.getAll(),
        kriteriaConfigService.getAll(),
      ]);
      setData(evidenceData);
      setKriteriaConfigs(configsData);
    } catch (error) {
      console.error('Error loading data:', error);
      showNotification('error', 'Gagal memuat data dari database');
    } finally {
      setIsLoading(false);
    }
  };

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
  };

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const groupedData = useMemo(() => {
    const groups: { [key: string]: { [key: string]: { [key: string]: Evidence[] } } } = {};
    
    data.forEach(item => {
      if (!groups[item.indikator]) groups[item.indikator] = {};
      if (!groups[item.indikator][item.kriteria]) groups[item.indikator][item.kriteria] = {};
      if (!groups[item.indikator][item.kriteria][item.proses]) {
        groups[item.indikator][item.kriteria][item.proses] = [];
      }
      groups[item.indikator][item.kriteria][item.proses].push(item);
    });

    return Object.entries(groups).map(([indikator, kriteriaGroups]) => ({
      indikator,
      subGroups: Object.entries(kriteriaGroups).map(([kriteria, prosesGroups]) => ({
        kriteria,
        items: Object.entries(prosesGroups).map(([proses, rows]) => ({
          proses,
          rows: [...rows].sort((a, b) => a.urutan - b.urutan)
        }))
      }))
    }));
  }, [data]);

  const calculateTotalScore = (kriteria: string, items: Evidence[]) => {
    const config = kriteriaConfigs.find(c => c.kriteria === kriteria);
    if (!config) return 0;

    if (config.jenisProses === 'komulatif') {
      return items.reduce((total, item) => item.bukti ? total + item.skor : total, 0);
    } else {
      let totalScore = 0;
      const sortedItems = [...items].sort((a, b) => a.urutan - b.urutan);
      
      for (let i = 0; i < sortedItems.length; i++) {
        const allPreviousHaveEvidence = sortedItems.slice(0, i).every(item => item.bukti !== null);
        if (!sortedItems[i].bukti || !allPreviousHaveEvidence) break;
        totalScore += sortedItems[i].skor;
      }
      
      return totalScore;
    }
  };

  const handleEdit = (row: Evidence) => {
    setEditingId(row.id);
    setEditingData({ ...row });
  };

  const handleSave = async () => {
    if (editingData) {
      try {
        setIsLoading(true);
        const updated = await evidenceService.update(editingData.id, editingData);
        setData(data.map(item => item.id === updated.id ? updated : item));
        setEditingId(null);
        setEditingData(null);
        showNotification('success', 'Data berhasil disimpan ke database');
      } catch (error) {
        console.error('Error saving:', error);
        showNotification('error', 'Gagal menyimpan data');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditingData(null);
  };

  const handleInputChange = (field: keyof Evidence, value: string | number) => {
    if (editingData) {
      setEditingData({ ...editingData, [field]: value });
    }
  };

  const handleJenisChange = async (kriteria: string, jenisProses: JenisProses) => {
    try {
      await kriteriaConfigService.upsert({ kriteria, jenisProses });
      setKriteriaConfigs(configs => 
        configs.map(config =>
          config.kriteria === kriteria ? { ...config, jenisProses } : config
        )
      );
      showNotification('success', 'Jenis proses berhasil diubah');
    } catch (error) {
      console.error('Error updating jenis:', error);
      showNotification('error', 'Gagal mengubah jenis proses');
    }
  };

  const handleAddRow = async () => {
    try {
      setIsLoading(true);
      const newRow = {
        indikator: "Indikator baru",
        kriteria: "Kriteria baru",
        proses: "Proses baru",
        urutan: 1,
        skor: 0,
        bukti: null,
        fileName: null,
        penanggungJawab: "PIC baru"
      };
      
      const created = await evidenceService.create(newRow);
      setData([...data, created]);
      handleEdit(created);

      if (!kriteriaConfigs.some(c => c.kriteria === created.kriteria)) {
        await kriteriaConfigService.upsert({
          kriteria: created.kriteria,
          jenisProses: 'opsional'
        });
        setKriteriaConfigs([...kriteriaConfigs, {
          kriteria: created.kriteria,
          jenisProses: 'opsional'
        }]);
      }
      
      showNotification('success', 'Baris baru berhasil ditambahkan');
    } catch (error) {
      console.error('Error adding row:', error);
      showNotification('error', 'Gagal menambahkan baris');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteRow = async (id: number) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus baris ini?')) {
      try {
        setIsLoading(true);
        await evidenceService.delete(id);
        setData(data.filter(item => item.id !== id));
        showNotification('success', 'Baris berhasil dihapus dari database');
      } catch (error) {
        console.error('Error deleting:', error);
        showNotification('error', 'Gagal menghapus baris');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handlePreview = (url: string | null) => {
    if (url) window.open(url, '_blank');
  };

  const handleExportExcel = () => {
    try {
      setIsLoading(true);
      exportToExcel(data);
      showNotification('success', 'Data berhasil diekspor ke Excel');
    } catch (error) {
      console.error('Error exporting Excel:', error);
      showNotification('error', 'Gagal mengekspor data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleImportExcel = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        setIsLoading(true);
        
        if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
          showNotification('error', 'File harus berformat Excel (.xlsx atau .xls)');
          return;
        }
        
        const importedData = await importFromExcel(file);
        
        if (importedData.length === 0) {
          showNotification('error', 'File Excel tidak mengandung data');
          return;
        }
        
        // Create all evidence records via API
        const promises = importedData.map(item => evidenceService.create(item));
        const created = await Promise.all(promises);
        
        setData([...data, ...created]);
        
        // Update kriteria configs
        const newKriteria = [...new Set(importedData.map(item => item.kriteria))];
        const existingKriteria = kriteriaConfigs.map(c => c.kriteria);
        
        const newConfigs = newKriteria
          .filter(k => !existingKriteria.includes(k))
          .map(k => ({ kriteria: k, jenisProses: 'opsional' as JenisProses }));
        
        if (newConfigs.length > 0) {
          await Promise.all(newConfigs.map(config => kriteriaConfigService.upsert(config)));
          setKriteriaConfigs([...kriteriaConfigs, ...newConfigs]);
        }
        
        showNotification('success', `Berhasil mengimpor ${created.length} baris data ke database`);
      } catch (error) {
        console.error('Error importing Excel:', error);
        showNotification('error', 'Gagal mengimpor file Excel');
      } finally {
        setIsLoading(false);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    }
  };

  return (
    <div className="space-y-4">
      {notification && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-lg ${
          notification.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
        } animate-slide-in flex items-center space-x-2`} role="alert">
          <span>{notification.message}</span>
          <button onClick={() => setNotification(null)} className="ml-4 text-white hover:text-gray-200 font-bold">✕</button>
        </div>
      )}

      {isLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center" role="status">
          <div className="bg-white px-6 py-4 rounded-lg shadow-xl flex items-center space-x-3">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            <span className="text-gray-700 font-medium">Memproses...</span>
          </div>
        </div>
      )}

      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setMode(mode === 'guest' ? 'admin' : 'guest')}
            className={`px-4 py-2 rounded ${mode === 'admin' ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'} text-white font-medium transition-colors`}
          >
            Mode: {mode === 'admin' ? 'Admin' : 'Guest'}
          </button>
          {mode === 'admin' && (
            <>
              <button onClick={handleAddRow} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded font-medium">
                Tambah Baris
              </button>
              <button onClick={handleExportExcel} className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded font-medium" disabled={isLoading}>
                Export Excel
              </button>
              <input
                type="file"
                accept=".xlsx,.xls"
                onChange={handleImportExcel}
                ref={fileInputRef}
                className="hidden"
              />
              <button onClick={() => fileInputRef.current?.click()} className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded font-medium" disabled={isLoading}>
                Import Excel
              </button>
              <button onClick={loadData} className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded font-medium">
                🔄 Refresh
              </button>
            </>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-300">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className="px-4 py-3 border-b text-left">Rincian Indikator</th>
              <th className="px-4 py-3 border-b text-left">Kriteria/Parameter Penilaian</th>
              <th className="px-4 py-3 border-b text-left">Jenis</th>
              <th className="px-4 py-3 border-b text-left">Proses/Hasil Kegiatan</th>
              <th className="px-4 py-3 border-b text-left">Urutan</th>
              <th className="px-4 py-3 border-b text-left">Skor</th>
              <th className="px-4 py-3 border-b text-left">Total Skor</th>
              <th className="px-4 py-3 border-b text-left">Bukti</th>
              <th className="px-4 py-3 border-b text-left">Penanggung Jawab</th>
              <th className="px-4 py-3 border-b text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {groupedData.map((group) => (
              group.subGroups.map((subGroup, subGroupIndex) => (
                subGroup.items.map((item, itemIndex) => (
                  item.rows.map((row, rowIndex) => (
                    <tr key={row.id} className="hover:bg-gray-50">
                      {subGroupIndex === 0 && itemIndex === 0 && rowIndex === 0 && (
                        <td className="px-4 py-3 border-b" rowSpan={group.subGroups.reduce((acc, sg) => acc + sg.items.reduce((a, i) => a + i.rows.length, 0), 0)}>
                          {editingId === row.id ? (
                            <input type="text" value={editingData?.indikator} className="w-full p-2 border rounded" onChange={(e) => handleInputChange('indikator', e.target.value)} />
                          ) : group.indikator}
                        </td>
                      )}
                      {itemIndex === 0 && rowIndex === 0 && (
                        <>
                          <td className="px-4 py-3 border-b" rowSpan={subGroup.items.reduce((acc, i) => acc + i.rows.length, 0)}>
                            {editingId === row.id ? (
                              <input type="text" value={editingData?.kriteria} className="w-full p-2 border rounded" onChange={(e) => handleInputChange('kriteria', e.target.value)} />
                            ) : subGroup.kriteria}
                          </td>
                          <td className="px-4 py-3 border-b text-center" rowSpan={subGroup.items.reduce((acc, i) => acc + i.rows.length, 0)}>
                            {mode === 'admin' ? (
                              <select value={kriteriaConfigs.find(c => c.kriteria === subGroup.kriteria)?.jenisProses || 'opsional'} className="w-full p-2 border rounded" onChange={(e) => handleJenisChange(subGroup.kriteria, e.target.value as JenisProses)}>
                                <option value="opsional">Opsional</option>
                                <option value="komulatif">Komulatif</option>
                              </select>
                            ) : (
                              kriteriaConfigs.find(c => c.kriteria === subGroup.kriteria)?.jenisProses === 'opsional' ? 'Opsional' : 'Komulatif'
                            )}
                          </td>
                        </>
                      )}
                      {rowIndex === 0 && (
                        <td className="px-4 py-3 border-b" rowSpan={item.rows.length}>
                          {editingId === row.id ? (
                            <textarea value={editingData?.proses} className="w-full p-2 border rounded" rows={3} onChange={(e) => handleInputChange('proses', e.target.value)} />
                          ) : item.proses}
                        </td>
                      )}
                      <td className="px-4 py-3 border-b text-center">
                        {editingId === row.id ? (
                          <input type="number" value={editingData?.urutan} min={1} className="w-20 p-2 border rounded" onChange={(e) => handleInputChange('urutan', parseInt(e.target.value) || 1)} />
                        ) : row.urutan}
                      </td>
                      <td className="px-4 py-3 border-b text-center">
                        {editingId === row.id ? (
                          <input type="number" step="0.01" value={editingData?.skor} className="w-full p-2 border rounded" onChange={(e) => handleInputChange('skor', parseFloat(e.target.value) || 0)} />
                        ) : row.skor.toFixed(2)}
                      </td>
                      {itemIndex === 0 && rowIndex === 0 && (
                        <td className="px-4 py-3 border-b text-center font-bold" rowSpan={subGroup.items.reduce((acc, i) => acc + i.rows.length, 0)}>
                          {calculateTotalScore(subGroup.kriteria, subGroup.items.flatMap(i => i.rows)).toFixed(2)}
                        </td>
                      )}
                      <td className="px-4 py-3 border-b">{row.fileName || 'Belum ada file'}</td>
                      <td className="px-4 py-3 border-b">
                        {editingId === row.id ? (
                          <input type="text" value={editingData?.penanggungJawab} className="w-full p-2 border rounded" onChange={(e) => handleInputChange('penanggungJawab', e.target.value)} />
                        ) : row.penanggungJawab}
                      </td>
                      <td className="px-4 py-3 border-b space-x-2">
                        {mode === 'admin' && (
                          <>
                            {editingId === row.id ? (
                              <>
                                <button onClick={handleSave} className="bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded text-sm">Simpan</button>
                                <button onClick={handleCancel} className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1.5 rounded text-sm">Batal</button>
                              </>
                            ) : (
                              <button onClick={() => handleEdit(row)} className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1.5 rounded text-sm">Edit</button>
                            )}
                            <button onClick={() => handleDeleteRow(row.id)} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded text-sm">Hapus</button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))
                ))
              ))
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

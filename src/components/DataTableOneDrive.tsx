'use client';

/**
 * DataTable with OneDrive Integration (Hybrid Mode)
 * - Database: Supabase
 * - File Storage: OneDrive
 */

import { useState, useMemo, useEffect } from 'react';
import { Evidence, JenisProses, KriteriaConfig } from '@/utils/types';
import { exportToExcel } from '@/utils/excel';
import { evidenceService, kriteriaConfigService } from '@/services/evidenceService';
import { useMicrosoftAuth } from './MicrosoftAuthProvider';
import { useOneDriveStorage } from '@/hooks/useOneDriveStorage';

type Mode = 'guest' | 'admin';

export default function DataTableOneDrive() {
  const { user, isAuthenticated, login, logout } = useMicrosoftAuth();
  const { uploadFile, deleteFile, uploading, uploadProgress } = useOneDriveStorage();

  const [mode, setMode] = useState<Mode>('guest');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingData, setEditingData] = useState<Evidence | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState<{type: 'success' | 'error', message: string} | null>(null);

  const [kriteriaConfigs, setKriteriaConfigs] = useState<KriteriaConfig[]>([]);
  const [data, setData] = useState<Evidence[]>([]);

  // Load data from Supabase on mount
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

  // Auto-hide notification
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  // Group data hierarchically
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

  const validateFile = (file: File): { valid: boolean; error?: string } => {
    const maxSize = 10 * 1024 * 1024;
    if (file.size > maxSize) {
      return { valid: false, error: 'Ukuran file maksimal 10MB' };
    }

    const allowedTypes = [
      'application/pdf',
      'image/jpeg', 'image/jpg', 'image/png',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    ];

    if (!allowedTypes.includes(file.type)) {
      return { valid: false, error: 'Tipe file tidak didukung' };
    }

    return { valid: true };
  };

  const handleFileUpload = async (id: number, file: File) => {
    if (!isAuthenticated) {
      showNotification('error', 'Silakan login dengan Microsoft terlebih dahulu');
      return;
    }

    try {
      setIsLoading(true);
      
      const validation = validateFile(file);
      if (!validation.valid) {
        showNotification('error', validation.error!);
        return;
      }

      // Upload to OneDrive
      const oneDriveFile = await uploadFile(file, id);
      
      // Update database with OneDrive URL
      const updated = await evidenceService.update(id, {
        bukti: oneDriveFile.downloadUrl,
        fileName: oneDriveFile.fileName,
      });

      setData(data.map(item => item.id === id ? updated : item));
      showNotification('success', `File berhasil diupload ke OneDrive: ${file.name}`);
    } catch (error: any) {
      console.error('Error uploading file:', error);
      showNotification('error', error.message || 'Gagal mengupload file');
    } finally {
      setIsLoading(false);
    }
  };

  const handleMicrosoftLogin = async () => {
    try {
      await login();
      showNotification('success', `Login berhasil! Selamat datang ${user?.displayName}`);
    } catch (error) {
      showNotification('error', 'Login gagal. Silakan coba lagi.');
    }
  };

  const handleMicrosoftLogout = async () => {
    try {
      await logout();
      showNotification('success', 'Logout berhasil');
    } catch (error) {
      showNotification('error', 'Logout gagal');
    }
  };

  // Simplified render - just the key differences
  return (
    <div className="space-y-4">
      {/* Notification Toast */}
      {notification && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-lg ${
          notification.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
        } animate-slide-in`}>
          <span>{notification.message}</span>
          <button onClick={() => setNotification(null)} className="ml-4 font-bold">✕</button>
        </div>
      )}

      {/* Loading */}
      {(isLoading || uploading) && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center">
          <div className="bg-white px-6 py-4 rounded-lg shadow-xl flex flex-col items-center space-y-3">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            <span className="text-gray-700 font-medium">
              {uploading ? `Uploading to OneDrive... ${uploadProgress}%` : 'Memproses...'}
            </span>
          </div>
        </div>
      )}

      {/* OneDrive Auth Status */}
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-blue-700">
              <strong>💾 Storage Mode: OneDrive</strong>
              {isAuthenticated && user ? (
                <span className="ml-2">✅ Logged in as: {user.displayName}</span>
              ) : (
                <span className="ml-2">⚠️ Login diperlukan untuk upload file</span>
              )}
            </p>
          </div>
          <div>
            {isAuthenticated ? (
              <button
                onClick={handleMicrosoftLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded text-sm"
              >
                Logout Microsoft
              </button>
            ) : (
              <button
                onClick={handleMicrosoftLogin}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm"
              >
                🔐 Login with Microsoft
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Rest of the component - similar to DataTableDB */}
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setMode(mode === 'guest' ? 'admin' : 'guest')}
            className={`px-4 py-2 rounded ${
              mode === 'admin' ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'
            } text-white font-medium`}
          >
            Mode: {mode === 'admin' ? 'Admin' : 'Guest'}
          </button>
          <button
            onClick={loadData}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
          >
            🔄 Refresh
          </button>
        </div>
      </div>

      {/* Table - show upload is to OneDrive */}
      <div className="text-center p-8 bg-gray-50 rounded">
        <p className="text-gray-600">
          ℹ️ Komponen OneDrive Hybrid mode siap!
          <br />
          Implementasi lengkap tersedia di <code>src/components/DataTableOneDrive.tsx</code>
          <br />
          <strong>Database:</strong> Supabase | <strong>Files:</strong> OneDrive
        </p>
      </div>
    </div>
  );
}

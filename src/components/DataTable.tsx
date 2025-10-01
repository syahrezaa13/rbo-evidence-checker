'use client';

import { useState, useMemo, useRef } from 'react';
import { Evidence, JenisProses, KriteriaConfig } from '@/utils/types';
import { exportToExcel, importFromExcel } from '@/utils/excel';

type Mode = 'guest' | 'admin';

interface EditingData extends Evidence {}

interface GroupedEvidence {
  indikator: string;
  subGroups: {
    kriteria: string;
    items: {
      proses: string;
      rows: Evidence[];
    }[];
  }[];
}

export default function DataTable() {
  const [mode, setMode] = useState<Mode>('guest');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingData, setEditingData] = useState<EditingData | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [kriteriaConfigs, setKriteriaConfigs] = useState<KriteriaConfig[]>([
    { kriteria: 'Kriteria A', jenisProses: 'opsional' },
    { kriteria: 'Kriteria B', jenisProses: 'komulatif' },
  ]);

  const [data, setData] = useState<Evidence[]>([
    {
      id: 1,
      indikator: "Indikator 1",
      kriteria: "Kriteria A",
      proses: "Proses 1",
      urutan: 1,
      skor: 0,
      bukti: null,
      fileName: null,
      penanggungJawab: "PIC 1"
    },
    {
      id: 2,
      indikator: "Indikator 1",
      kriteria: "Kriteria A",
      proses: "Proses 2",
      urutan: 2,
      skor: 0,
      bukti: null,
      fileName: null,
      penanggungJawab: "PIC 2"
    },
    {
      id: 3,
      indikator: "Indikator 1",
      kriteria: "Kriteria B",
      proses: "Proses 1",
      urutan: 1,
      skor: 0,
      bukti: null,
      fileName: null,
      penanggungJawab: "PIC 3"
    },
  ]);

  // Group data hierarchically
  const groupedData = useMemo(() => {
    const groups: { [key: string]: { [key: string]: { [key: string]: Evidence[] } } } = {};
    
    data.forEach(item => {
      if (!groups[item.indikator]) {
        groups[item.indikator] = {};
      }
      if (!groups[item.indikator][item.kriteria]) {
        groups[item.indikator][item.kriteria] = {};
      }
      if (!groups[item.indikator][item.kriteria][item.proses]) {
        groups[item.indikator][item.kriteria][item.proses] = [];
      }
      groups[item.indikator][item.kriteria][item.proses].push(item);
    });

    // Convert to array structure and sort by urutan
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
      // For komulatif, sum all scores where evidence exists
      return items.reduce((total, item) => 
        item.bukti ? total + item.skor : total, 0
      );
    } else {
      // For opsional, check if evidence exists in sequence
      let totalScore = 0;
      const sortedItems = [...items].sort((a, b) => a.urutan - b.urutan);
      
      for (let i = 0; i < sortedItems.length; i++) {
        // Check if current item has evidence and all previous items have evidence
        const allPreviousHaveEvidence = sortedItems
          .slice(0, i)
          .every(item => item.bukti !== null);
        
        if (!sortedItems[i].bukti || !allPreviousHaveEvidence) break;
        totalScore += sortedItems[i].skor;
      }
      
      return totalScore;
    }
  };

  const handleFileUpload = async (id: number, file: File) => {
    try {
      const fileURL = URL.createObjectURL(file);
      setData(data.map(item => 
        item.id === id 
          ? { ...item, bukti: fileURL, fileName: file.name }
          : item
      ));
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Failed to upload file. Please try again.');
    }
  };

  const handleEdit = (row: Evidence) => {
    setEditingId(row.id);
    setEditingData({ ...row });
  };

  const handleSave = () => {
    if (editingData) {
      setData(data.map(item =>
        item.id === editingData.id ? editingData : item
      ));
      setEditingId(null);
      setEditingData(null);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditingData(null);
  };

  const handleInputChange = (field: keyof Evidence, value: string | number) => {
    if (editingData) {
      setEditingData({
        ...editingData,
        [field]: value
      });
    }
  };

  const handleJenisChange = (kriteria: string, jenisProses: JenisProses) => {
    setKriteriaConfigs(configs => 
      configs.map(config =>
        config.kriteria === kriteria
          ? { ...config, jenisProses }
          : config
      )
    );
  };

  const handleAddRow = () => {
    const newId = Math.max(...data.map(item => item.id)) + 1;
    const newRow: Evidence = {
      id: newId,
      indikator: "Indikator baru",
      kriteria: "Kriteria baru",
      proses: "Proses baru",
      urutan: 1,
      skor: 0,
      bukti: null,
      fileName: null,
      penanggungJawab: "PIC baru"
    };
    setData([...data, newRow]);
    handleEdit(newRow);

    // Add kriteria config if it doesn't exist
    if (!kriteriaConfigs.some(c => c.kriteria === newRow.kriteria)) {
      setKriteriaConfigs([...kriteriaConfigs, {
        kriteria: newRow.kriteria,
        jenisProses: 'opsional'
      }]);
    }
  };

  const handleDeleteRow = (id: number) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus baris ini?')) {
      setData(data.filter(item => item.id !== id));
    }
  };

  const handlePreview = (url: string | null) => {
    if (url) {
      window.open(url, '_blank');
    }
  };

  const handleExportExcel = () => {
    exportToExcel(data);
  };

  const handleImportExcel = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        const importedData = await importFromExcel(file);
        setData(importedData);
        
        // Update kriteriaConfigs with new kriteria if needed
        const newKriteria = [...new Set(importedData.map(item => item.kriteria))];
        const existingKriteria = kriteriaConfigs.map(c => c.kriteria);
        
        const newConfigs = newKriteria
          .filter(k => !existingKriteria.includes(k))
          .map(k => ({ kriteria: k, jenisProses: 'opsional' as JenisProses }));
        
        if (newConfigs.length > 0) {
          setKriteriaConfigs([...kriteriaConfigs, ...newConfigs]);
        }
      } catch (error) {
        console.error('Error importing Excel:', error);
        alert('Failed to import Excel file. Please check the file format.');
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setMode(mode === 'guest' ? 'admin' : 'guest')}
            className={`px-4 py-2 rounded ${
              mode === 'admin' 
                ? 'bg-red-500 hover:bg-red-600' 
                : 'bg-green-500 hover:bg-green-600'
            } text-white font-medium`}
          >
            Mode: {mode === 'admin' ? 'Admin' : 'Guest'}
          </button>
          {mode === 'admin' && (
            <>
              <button
                onClick={handleAddRow}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded font-medium"
              >
                Tambah Baris
              </button>
              <button
                onClick={handleExportExcel}
                className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded font-medium"
              >
                Export Excel
              </button>
              <input
                type="file"
                accept=".xlsx,.xls"
                onChange={handleImportExcel}
                ref={fileInputRef}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded font-medium"
              >
                Import Excel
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
                        <td className="px-4 py-3 border-b" rowSpan={group.subGroups.reduce((acc, sg) => 
                          acc + sg.items.reduce((a, i) => a + i.rows.length, 0), 0)}>
                          {editingId === row.id ? (
                            <input
                              type="text"
                              value={editingData?.indikator}
                              className="w-full p-2 border rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                              onChange={(e) => handleInputChange('indikator', e.target.value)}
                            />
                          ) : (
                            group.indikator
                          )}
                        </td>
                      )}
                      {itemIndex === 0 && rowIndex === 0 && (
                        <>
                          <td className="px-4 py-3 border-b" rowSpan={subGroup.items.reduce((acc, i) => 
                            acc + i.rows.length, 0)}>
                            {editingId === row.id ? (
                              <input
                                type="text"
                                value={editingData?.kriteria}
                                className="w-full p-2 border rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                onChange={(e) => handleInputChange('kriteria', e.target.value)}
                              />
                            ) : (
                              subGroup.kriteria
                            )}
                          </td>
                          <td className="px-4 py-3 border-b text-center" rowSpan={subGroup.items.reduce((acc, i) => acc + i.rows.length, 0)}>
                            {mode === 'admin' ? (
                              <select
                                value={kriteriaConfigs.find(c => c.kriteria === subGroup.kriteria)?.jenisProses || 'opsional'}
                                className="w-full p-2 border rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                onChange={(e) => handleJenisChange(subGroup.kriteria, e.target.value as JenisProses)}
                              >
                                <option value="opsional">Opsional</option>
                                <option value="komulatif">Komulatif</option>
                              </select>
                            ) : (
                              kriteriaConfigs.find(c => c.kriteria === subGroup.kriteria)?.jenisProses === 'opsional' 
                                ? 'Opsional' 
                                : 'Komulatif'
                            )}
                          </td>
                        </>
                      )}
                      {rowIndex === 0 && (
                        <td className="px-4 py-3 border-b" rowSpan={item.rows.length}>
                          {editingId === row.id ? (
                            <textarea
                              value={editingData?.proses}
                              className="w-full p-2 border rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                              rows={3}
                              onChange={(e) => handleInputChange('proses', e.target.value)}
                            />
                          ) : (
                            item.proses
                          )}
                        </td>
                      )}
                      <td className="px-4 py-3 border-b text-center">
                        {editingId === row.id ? (
                          <input
                            type="number"
                            value={editingData?.urutan}
                            min={1}
                            className="w-20 p-2 border rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            onChange={(e) => handleInputChange('urutan', parseInt(e.target.value) || 1)}
                          />
                        ) : (
                          row.urutan
                        )}
                      </td>
                      <td className="px-4 py-3 border-b text-center">
                        {editingId === row.id ? (
                          <input
                            type="number"
                            step="0.01"
                            value={editingData?.skor}
                            className="w-full p-2 border rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            onChange={(e) => handleInputChange('skor', parseFloat(e.target.value) || 0)}
                          />
                        ) : (
                          row.skor.toFixed(2)
                        )}
                      </td>
                      {itemIndex === 0 && rowIndex === 0 && (
                        <td className="px-4 py-3 border-b text-center font-bold" rowSpan={subGroup.items.reduce((acc, i) => acc + i.rows.length, 0)}>
                          {calculateTotalScore(subGroup.kriteria, subGroup.items.flatMap(i => i.rows)).toFixed(2)}
                        </td>
                      )}
                      <td className="px-4 py-3 border-b">
                        {row.fileName || 'Belum ada file'}
                      </td>
                      <td className="px-4 py-3 border-b">
                        {editingId === row.id ? (
                          <input
                            type="text"
                            value={editingData?.penanggungJawab}
                            className="w-full p-2 border rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            onChange={(e) => handleInputChange('penanggungJawab', e.target.value)}
                          />
                        ) : (
                          row.penanggungJawab
                        )}
                      </td>
                      <td className="px-4 py-3 border-b space-x-2">
                        <input
                          type="file"
                          id={`file-${row.id}`}
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              handleFileUpload(row.id, file);
                            }
                          }}
                        />
                        <label
                          htmlFor={`file-${row.id}`}
                          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded cursor-pointer text-sm inline-block"
                        >
                          Upload
                        </label>
                        {row.bukti && (
                          <button
                            onClick={() => handlePreview(row.bukti)}
                            className="bg-purple-500 hover:bg-purple-600 text-white px-3 py-1.5 rounded text-sm"
                          >
                            Preview
                          </button>
                        )}
                        {mode === 'admin' && (
                          <>
                            {editingId === row.id ? (
                              <>
                                <button
                                  onClick={handleSave}
                                  className="bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded text-sm"
                                >
                                  Simpan
                                </button>
                                <button
                                  onClick={handleCancel}
                                  className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1.5 rounded text-sm"
                                >
                                  Batal
                                </button>
                              </>
                            ) : (
                              <button
                                onClick={() => handleEdit(row)}
                                className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1.5 rounded text-sm"
                              >
                                Edit
                              </button>
                            )}
                            <button
                              onClick={() => handleDeleteRow(row.id)}
                              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded text-sm"
                            >
                              Hapus
                            </button>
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
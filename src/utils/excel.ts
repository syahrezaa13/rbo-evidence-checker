import { Evidence } from './types';
import * as XLSX from 'xlsx';

export const exportToExcel = (data: Evidence[]) => {
  const worksheet = XLSX.utils.json_to_sheet(data.map(item => ({
    'Rincian Indikator': item.indikator,
    'Kriteria/Parameter Penilaian': item.kriteria,
    'Proses/Hasil Kegiatan': item.proses,
    'Urutan': item.urutan,
    'Skor': item.skor,
    'Penanggung Jawab': item.penanggungJawab,
    'File Bukti': item.fileName || ''
  })));

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Evidence');
  
  XLSX.writeFile(workbook, 'evidence_data.xlsx');
};

export const importFromExcel = async (file: File): Promise<Evidence[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);

        const evidence: Evidence[] = jsonData.map((row: any, index) => ({
          id: index + 1,
          indikator: row['Rincian Indikator'] || '',
          kriteria: row['Kriteria/Parameter Penilaian'] || '',
          proses: row['Proses/Hasil Kegiatan'] || '',
          urutan: parseInt(row['Urutan']) || 1,
          skor: parseFloat(row['Skor']) || 0,
          bukti: null,
          fileName: row['File Bukti'] || null,
          penanggungJawab: row['Penanggung Jawab'] || ''
        }));

        resolve(evidence);
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = (error) => reject(error);
    reader.readAsBinaryString(file);
  });
};
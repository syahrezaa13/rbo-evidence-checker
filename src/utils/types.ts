export type JenisProses = 'opsional' | 'komulatif';

export interface Evidence {
  id: number;
  indikator: string;
  kriteria: string;
  proses: string;
  urutan: number;  // Added for sequential scoring in opsional mode
  skor: number;
  bukti: string | null;
  fileName: string | null;
  penanggungJawab: string;
}

export interface KriteriaConfig {
  kriteria: string;
  jenisProses: JenisProses;
}
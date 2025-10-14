import { createClient } from '@supabase/supabase-js';

// Get from environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Create a single supabase client for interacting with your database
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types for database
export type Database = {
  public: {
    Tables: {
      evidence: {
        Row: {
          id: number;
          indikator: string;
          kriteria: string;
          proses: string;
          urutan: number;
          skor: number;
          bukti: string | null;
          file_name: string | null;
          penanggung_jawab: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: number;
          indikator: string;
          kriteria: string;
          proses: string;
          urutan: number;
          skor: number;
          bukti?: string | null;
          file_name?: string | null;
          penanggung_jawab: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: number;
          indikator?: string;
          kriteria?: string;
          proses?: string;
          urutan?: number;
          skor?: number;
          bukti?: string | null;
          file_name?: string | null;
          penanggung_jawab?: string;
          updated_at?: string;
        };
      };
      kriteria_configs: {
        Row: {
          id: number;
          kriteria: string;
          jenis_proses: 'opsional' | 'komulatif';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: number;
          kriteria: string;
          jenis_proses: 'opsional' | 'komulatif';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: number;
          kriteria?: string;
          jenis_proses?: 'opsional' | 'komulatif';
          updated_at?: string;
        };
      };
    };
  };
};

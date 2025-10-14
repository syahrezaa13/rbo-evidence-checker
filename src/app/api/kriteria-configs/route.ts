import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const isSupabaseConfigured = 
  process.env.NEXT_PUBLIC_SUPABASE_URL && 
  process.env.NEXT_PUBLIC_SUPABASE_URL !== 'https://xxxxx.supabase.co' &&
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.length > 100;

let supabase: any = null;

if (isSupabaseConfigured) {
  supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

let memoryConfigs = [
  { kriteria: 'Kriteria A', jenisProses: 'opsional' },
  { kriteria: 'Kriteria B', jenisProses: 'komulatif' },
];

// GET all kriteria configs
export async function GET() {
  try {
    if (supabase) {
      const { data, error } = await supabase
        .from('kriteria_configs')
        .select('*')
        .order('id', { ascending: true });

      if (error) throw error;

      const configs = data.map((item: any) => ({
        kriteria: item.kriteria,
        jenisProses: item.jenis_proses,
      }));

      return NextResponse.json(configs);
    } else {
      return NextResponse.json(memoryConfigs);
    }
  } catch (error) {
    console.error('Error fetching configs:', error);
    return NextResponse.json(
      { error: 'Gagal mengambil data konfigurasi' },
      { status: 500 }
    );
  }
}

// POST/PUT upsert kriteria config
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (supabase) {
      const { data, error } = await supabase
        .from('kriteria_configs')
        .upsert(
          {
            kriteria: body.kriteria,
            jenis_proses: body.jenisProses,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'kriteria' }
        )
        .select()
        .single();

      if (error) throw error;

      const config = {
        kriteria: data.kriteria,
        jenisProses: data.jenis_proses,
      };

      return NextResponse.json(config);
    } else {
      // Update memory
      const existing = memoryConfigs.find(c => c.kriteria === body.kriteria);
      if (existing) {
        existing.jenisProses = body.jenisProses;
      } else {
        memoryConfigs.push({ kriteria: body.kriteria, jenisProses: body.jenisProses });
      }
      
      return NextResponse.json({ kriteria: body.kriteria, jenisProses: body.jenisProses });
    }
  } catch (error) {
    console.error('Error saving config:', error);
    return NextResponse.json(
      { error: 'Gagal menyimpan konfigurasi' },
      { status: 500 }
    );
  }
}

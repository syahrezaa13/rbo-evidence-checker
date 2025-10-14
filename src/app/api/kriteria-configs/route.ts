import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
);

// GET all kriteria configs
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('kriteria_configs')
      .select('*')
      .order('id', { ascending: true });

    if (error) throw error;

    const configs = data.map(item => ({
      kriteria: item.kriteria,
      jenisProses: item.jenis_proses,
    }));

    return NextResponse.json(configs);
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
  } catch (error) {
    console.error('Error saving config:', error);
    return NextResponse.json(
      { error: 'Gagal menyimpan konfigurasi' },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
);

// GET all evidence
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('evidence')
      .select('*')
      .order('id', { ascending: true });

    if (error) throw error;

    const evidenceData = data.map(item => ({
      id: item.id,
      indikator: item.indikator,
      kriteria: item.kriteria,
      proses: item.proses,
      urutan: item.urutan,
      skor: item.skor,
      bukti: item.bukti,
      fileName: item.file_name,
      penanggungJawab: item.penanggung_jawab,
    }));

    return NextResponse.json(evidenceData);
  } catch (error) {
    console.error('Error fetching evidence:', error);
    return NextResponse.json(
      { error: 'Gagal mengambil data evidence' },
      { status: 500 }
    );
  }
}

// POST new evidence
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { data, error } = await supabase
      .from('evidence')
      .insert([
        {
          indikator: body.indikator,
          kriteria: body.kriteria,
          proses: body.proses,
          urutan: body.urutan,
          skor: body.skor,
          bukti: body.bukti,
          file_name: body.fileName,
          penanggung_jawab: body.penanggungJawab,
        },
      ])
      .select()
      .single();

    if (error) throw error;

    const evidenceData = {
      id: data.id,
      indikator: data.indikator,
      kriteria: data.kriteria,
      proses: data.proses,
      urutan: data.urutan,
      skor: data.skor,
      bukti: data.bukti,
      fileName: data.file_name,
      penanggungJawab: data.penanggung_jawab,
    };

    return NextResponse.json(evidenceData, { status: 201 });
  } catch (error) {
    console.error('Error creating evidence:', error);
    return NextResponse.json(
      { error: 'Gagal menambahkan evidence' },
      { status: 500 }
    );
  }
}

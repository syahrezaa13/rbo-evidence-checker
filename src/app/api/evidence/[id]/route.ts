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

// PUT update evidence
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const { data, error } = await supabase
      .from('evidence')
      .update({
        indikator: body.indikator,
        kriteria: body.kriteria,
        proses: body.proses,
        urutan: body.urutan,
        skor: body.skor,
        bukti: body.bukti,
        file_name: body.fileName,
        penanggung_jawab: body.penanggungJawab,
        updated_at: new Date().toISOString(),
      })
      .eq('id', params.id)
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

    return NextResponse.json(evidenceData);
  } catch (error) {
    console.error('Error updating evidence:', error);
    return NextResponse.json(
      { error: 'Gagal mengupdate evidence' },
      { status: 500 }
    );
  }
}

// DELETE evidence
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { error } = await supabase
      .from('evidence')
      .delete()
      .eq('id', params.id);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting evidence:', error);
    return NextResponse.json(
      { error: 'Gagal menghapus evidence' },
      { status: 500 }
    );
  }
}

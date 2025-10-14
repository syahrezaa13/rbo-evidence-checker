import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// Check if Supabase is configured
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

// In-memory storage for demo (when Supabase not configured)
let memoryData: any[] = [
  {
    id: 1,
    indikator: "Indikator 1",
    kriteria: "Kriteria A",
    proses: "Proses 1",
    urutan: 1,
    skor: 10,
    bukti: null,
    file_name: null,
    penanggung_jawab: "PIC 1",
  },
  {
    id: 2,
    indikator: "Indikator 1",
    kriteria: "Kriteria A",
    proses: "Proses 2",
    urutan: 2,
    skor: 20,
    bukti: null,
    file_name: null,
    penanggung_jawab: "PIC 2",
  },
  {
    id: 3,
    indikator: "Indikator 1",
    kriteria: "Kriteria B",
    proses: "Proses 1",
    urutan: 1,
    skor: 15,
    bukti: null,
    file_name: null,
    penanggung_jawab: "PIC 3",
  },
];

// GET all evidence
export async function GET() {
  try {
    // Use Supabase if configured, otherwise use memory data
    if (supabase) {
      const { data, error } = await supabase
        .from('evidence')
        .select('*')
        .order('id', { ascending: true });

      if (error) throw error;

      const evidenceData = data.map((item: any) => ({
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
    } else {
      // Return memory data
      const evidenceData = memoryData.map(item => ({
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
    }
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

    if (supabase) {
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
    } else {
      // Use memory storage
      const newId = memoryData.length > 0 ? Math.max(...memoryData.map(item => item.id)) + 1 : 1;
      const newData = {
        id: newId,
        indikator: body.indikator,
        kriteria: body.kriteria,
        proses: body.proses,
        urutan: body.urutan,
        skor: body.skor,
        bukti: body.bukti,
        file_name: body.fileName,
        penanggung_jawab: body.penanggungJawab,
      };
      
      memoryData.push(newData);

      return NextResponse.json({
        id: newData.id,
        indikator: newData.indikator,
        kriteria: newData.kriteria,
        proses: newData.proses,
        urutan: newData.urutan,
        skor: newData.skor,
        bukti: newData.bukti,
        fileName: newData.file_name,
        penanggungJawab: newData.penanggung_jawab,
      }, { status: 201 });
    }
  } catch (error) {
    console.error('Error creating evidence:', error);
    return NextResponse.json(
      { error: 'Gagal menambahkan evidence' },
      { status: 500 }
    );
  }
}

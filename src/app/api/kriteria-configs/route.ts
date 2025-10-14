import { NextRequest, NextResponse } from 'next/server';
import { kriteriaConfigDb } from '@/lib/database';

// GET all kriteria configs
export async function GET() {
  try {
    const data = kriteriaConfigDb.getAll();
    
    const configs = data.map((item: any) => ({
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

    const data: any = kriteriaConfigDb.upsert(body.kriteria, body.jenisProses);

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

import { NextRequest, NextResponse } from 'next/server';
import { evidenceDb } from '@/lib/database';

// PUT update evidence
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    const body = await request.json();

    const updateData: any = {};
    
    if (body.indikator !== undefined) updateData.indikator = body.indikator;
    if (body.kriteria !== undefined) updateData.kriteria = body.kriteria;
    if (body.proses !== undefined) updateData.proses = body.proses;
    if (body.urutan !== undefined) updateData.urutan = body.urutan;
    if (body.skor !== undefined) updateData.skor = body.skor;
    if (body.bukti !== undefined) updateData.bukti = body.bukti;
    if (body.fileName !== undefined) updateData.file_name = body.fileName;
    if (body.penanggungJawab !== undefined) updateData.penanggung_jawab = body.penanggungJawab;

    const data: any = evidenceDb.update(id, updateData);

    if (!data) {
      return NextResponse.json(
        { error: 'Evidence tidak ditemukan' },
        { status: 404 }
      );
    }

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
      { error: 'Gagal memperbarui evidence' },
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
    const id = parseInt(params.id);
    
    evidenceDb.delete(id);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting evidence:', error);
    return NextResponse.json(
      { error: 'Gagal menghapus evidence' },
      { status: 500 }
    );
  }
}

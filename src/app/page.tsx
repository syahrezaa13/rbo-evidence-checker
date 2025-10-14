import DataTableDB from '@/components/DataTableDB';

export default function Home() {
  return (
    <main className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Evidence Checker - Multi User</h1>
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
        <p className="text-sm text-blue-700">
          💡 <strong>Mode Multi-User Aktif:</strong> Semua perubahan tersimpan ke database dan dapat diakses oleh semua pengguna secara real-time.
        </p>
      </div>
      <DataTableDB />
    </main>
  );
}
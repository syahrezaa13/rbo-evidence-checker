import DataTableDB from '@/components/DataTableDB';

export default function Home() {
  return (
    <main className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Evidence Checker - Multi User</h1>
      <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-4">
        <p className="text-sm text-green-700">
          ✅ <strong>Database Persistent Aktif!</strong> Data tersimpan permanent di SQLite database lokal. Semua perubahan akan tetap ada setelah restart server.
        </p>
      </div>
      <DataTableDB />
    </main>
  );
}
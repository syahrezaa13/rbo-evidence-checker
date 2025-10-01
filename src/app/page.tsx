import DataTable from '@/components/DataTable';

export default function Home() {
  return (
    <main className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Evidence Checker</h1>
      <DataTable />
    </main>
  );
}
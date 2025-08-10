import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <header className="mb-10">
          <h1 className="text-3xl font-semibold text-slate-800">Rendimiento Académico</h1>
          <p className="text-slate-500 mt-1">Prototipo Next.js listo para migración.</p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a href="/rendimiento" className="group rounded-2xl border bg-white p-6 hover:shadow-md transition">
            <h3 className="text-lg font-medium text-slate-800 group-hover:text-brand">Ver Rendimiento</h3>
            <p className="text-sm text-slate-500 mt-1">Tabla y filtros (placeholder).</p>
          </a>

          <a href="/importar" className="group rounded-2xl border bg-white p-6 hover:shadow-md transition">
            <h3 className="text-lg font-medium text-slate-800 group-hover:text-brand">Importar CSV</h3>
            <p className="text-sm text-slate-500 mt-1">Carga de datos (placeholder).</p>
          </a>

          <a href="/informes" className="group rounded-2xl border bg-white p-6 hover:shadow-md transition">
            <h3 className="text-lg font-medium text-slate-800 group-hover:text-brand">Informes</h3>
            <p className="text-sm text-slate-500 mt-1">Supervisión y consolidado.</p>
          </a>
        </section>
      </div>
    </main>
  );
}

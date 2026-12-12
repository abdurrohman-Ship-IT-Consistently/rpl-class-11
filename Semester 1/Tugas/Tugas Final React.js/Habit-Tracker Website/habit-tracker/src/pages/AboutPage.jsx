import { Link } from "react-router-dom";

const CREATOR_NAME = "Abdurrohman";

export function AboutPage() {
  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Tentang Habit Tracker
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Habit Tracker membantu pengguna mencatat kebiasaan rutin, melacak status{" "}
          <strong className="font-semibold text-slate-800">Aktif</strong> atau{" "}
          <strong className="font-semibold text-slate-800">Selesai</strong>, serta
          menandai prioritas{" "}
          <strong className="font-semibold text-slate-800">Target Mingguan</strong>.
          Data lokal tersimpan otomatis di browser melalui{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5">localStorage</code>.
        </p>
      </div>

      <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
        <p className="font-semibold text-slate-900">Informasi Pembuat & Proyek</p>
        <p className="mt-1">
          Dibuat oleh{" "}
          <strong className="font-bold text-teal-600">{CREATOR_NAME}</strong>{" "}
          — Proyek individu React Vibe Coding Challenge (React + Vite, Tailwind CSS,
          React Router DOM, Chart.js).
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Seluruh data contoh bersifat fiktif untuk kebutuhan pembelajaran dan demo.
        </p>
      </div>

      <Link
        to="/"
        className="inline-block rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
      >
        Kembali ke Dashboard
      </Link>
    </section>
  );
}
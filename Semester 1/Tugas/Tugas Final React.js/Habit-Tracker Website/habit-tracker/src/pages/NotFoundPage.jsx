import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
      <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
        404 — Rute Tidak Ditemukan
      </p>
      <h1 className="text-2xl font-bold text-slate-900">
        Halaman Tidak Tersedia
      </h1>
      <p className="mx-auto max-w-md text-sm text-slate-600">
        URL yang kamu buka tidak terdaftar pada aplikasi ini. Kembali ke Dashboard untuk melanjutkan.
      </p>
      <Link
        to="/"
        className="inline-block rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
      >
        Kembali ke Dashboard
      </Link>
    </section>
  );
}
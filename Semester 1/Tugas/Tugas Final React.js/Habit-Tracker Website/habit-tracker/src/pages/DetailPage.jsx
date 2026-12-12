import { Link, useParams } from "react-router-dom";

export function DetailPage({ habits, onToggleGoal }) {
  const { id } = useParams();
  const habit = habits.find((item) => item.id === id);

  if (!habit) {
    return (
      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h1 className="text-xl font-bold text-slate-900">
          Kebiasaan Tidak Ditemukan
        </h1>
        <p className="text-sm text-slate-600">
          Data dengan ID <code className="rounded bg-slate-100 px-1.5 py-0.5">{id}</code> tidak tersedia atau sudah dihapus.
        </p>
        <Link
          to="/explore"
          className="inline-block rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          ← Kembali ke Explore
        </Link>
      </section>
    );
  }

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          {habit.category}
        </span>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            habit.status === "Selesai"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-amber-100 text-amber-800"
          }`}
        >
          {habit.status}
        </span>
      </div>

      <div>
        <h1 className="text-2xl font-bold text-slate-900">{habit.name}</h1>
        <p className="mt-2 text-sm text-slate-600">
          Target konsistensi:{" "}
          <strong className="font-semibold text-slate-900">
            {habit.weeklyTarget} hari per minggu
          </strong>
        </p>
        <p className="mt-1 text-sm text-slate-600">
          Prioritas Target Mingguan:{" "}
          <strong className="font-semibold text-slate-900">
            {habit.weeklyGoal ? "Ya (Aktif)" : "Belum ditandai"}
          </strong>
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={() => onToggleGoal(habit.id)}
          className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          {habit.weeklyGoal ? "Hapus Target Mingguan" : "Tandai Target Mingguan"}
        </button>

        <Link
          to="/manage"
          className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Kelola / Edit Data
        </Link>

        <Link
          to="/explore"
          className="text-sm font-semibold text-slate-600 hover:text-slate-900"
        >
          ← Kembali ke Daftar
        </Link>
      </div>
    </section>
  );
}
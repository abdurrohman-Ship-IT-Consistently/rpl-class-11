import { Link } from "react-router-dom";

const CATEGORY_BADGE = {
  Belajar: "bg-sky-50 text-sky-700 ring-1 ring-sky-200/70",
  Kesehatan: "bg-teal-50 text-teal-700 ring-1 ring-teal-200/70",
  Kebugaran: "bg-orange-50 text-orange-700 ring-1 ring-orange-200/70",
  Produktivitas: "bg-violet-50 text-violet-700 ring-1 ring-violet-200/70",
};

export function HabitCard({
  habit,
  onToggleGoal,
  onEdit,
  onDelete,
  showManageActions = false,
}) {
  const isCompleted = habit.status === "Selesai";
  const categoryClass =
    CATEGORY_BADGE[habit.category] ||
    "bg-slate-100 text-slate-700 ring-1 ring-slate-200";

  return (
    <article
      className={`flex h-full flex-col justify-between rounded-2xl border bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-sm ${
        habit.weeklyGoal
          ? "border-indigo-300 ring-1 ring-indigo-100"
          : "border-slate-200 hover:border-slate-300"
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${categoryClass}`}
          >
            {habit.category}
          </span>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
              isCompleted
                ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                : "bg-amber-50 text-amber-800 ring-1 ring-amber-200"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isCompleted ? "bg-emerald-600" : "bg-amber-500"
              }`}
            />
            {habit.status}
          </span>
        </div>

        <h3 className="mt-3.5 text-lg font-bold leading-snug text-slate-900">
          {habit.name}
        </h3>

        <p className="mt-1.5 text-sm text-slate-600">
          Target ritme:{" "}
          <span className="font-semibold text-slate-800">
            {habit.weeklyTarget} hari / minggu
          </span>
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={() => onToggleGoal(habit.id)}
          className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
            habit.weeklyGoal
              ? "bg-indigo-600 text-white shadow-xs hover:bg-indigo-700"
              : "border border-slate-300 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/50 hover:text-indigo-700"
          }`}
        >
          {habit.weeklyGoal ? "Target Mingguan ★" : "+ Target Mingguan"}
        </button>

        <div className="flex items-center gap-1.5">
          <Link
            to={`/explore/${habit.id}`}
            className="rounded-xl px-3 py-2 text-xs font-semibold text-indigo-600 transition hover:bg-indigo-50"
          >
            Detail
          </Link>

          {showManageActions && (
            <>
              <button
                type="button"
                onClick={() => onEdit(habit)}
                className="rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => onDelete(habit)}
                className="rounded-xl border border-rose-200 bg-rose-50/40 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100/70"
              >
                Hapus
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
const ACCENT_STYLES = {
  default: "border-slate-200 bg-white text-indigo-600",
  success: "border-emerald-200/80 bg-white text-emerald-600",
  goal: "border-indigo-200 bg-white text-indigo-600",
};

export function StatCard({ title, value, helperText, accent = "default" }) {
  const cardStyle = ACCENT_STYLES[accent] || ACCENT_STYLES.default;

  return (
    <div
      className={`rounded-2xl border p-5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-sm ${cardStyle}`}
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        {title}
      </p>
      <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
        {value}
      </p>
      {helperText && (
        <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
          {helperText}
        </p>
      )}
    </div>
  );
}
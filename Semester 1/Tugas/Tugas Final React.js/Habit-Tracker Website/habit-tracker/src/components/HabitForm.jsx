import { useEffect, useState } from "react";

const CATEGORIES = ["Belajar", "Kesehatan", "Kebugaran", "Produktivitas"];

const EMPTY_FORM = {
  name: "",
  category: "Belajar",
  weeklyTarget: 5,
  status: "Aktif",
  weeklyGoal: false,
};

export function HabitForm({ editingHabit, onSubmitHabit, onCancelEdit }) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (editingHabit) {
      setFormData({
        name: editingHabit.name,
        category: editingHabit.category,
        weeklyTarget: editingHabit.weeklyTarget,
        status: editingHabit.status,
        weeklyGoal: Boolean(editingHabit.weeklyGoal),
      });
      setErrorMessage("");
    } else {
      setFormData(EMPTY_FORM);
      setErrorMessage("");
    }
  }, [editingHabit]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : name === "weeklyTarget"
            ? Number(value)
            : value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = formData.name.trim();
    const targetNumber = Number(formData.weeklyTarget);

    if (!trimmedName) {
      setErrorMessage("Nama kebiasaan wajib diisi.");
      return;
    }

    if (trimmedName.length < 3) {
      setErrorMessage("Nama kebiasaan minimal 3 karakter.");
      return;
    }

    if (!Number.isFinite(targetNumber) || targetNumber < 1 || targetNumber > 7) {
      setErrorMessage("Target mingguan harus berupa angka antara 1 sampai 7.");
      return;
    }

    setErrorMessage("");
    onSubmitHabit({
      name: trimmedName,
      category: formData.category,
      weeklyTarget: targetNumber,
      status: formData.status,
      weeklyGoal: formData.weeklyGoal,
    });

    if (!editingHabit) {
      setFormData(EMPTY_FORM);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-slate-900">
          {editingHabit ? "Edit Kebiasaan" : "Tambah Kebiasaan Baru"}
        </h2>
        {editingHabit && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="text-xs font-semibold text-slate-500 hover:text-slate-800"
          >
            Batal Edit
          </button>
        )}
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-700"
        >
          {errorMessage}
        </div>
      )}

      <div>
        <label
          htmlFor="habit-name"
          className="mb-1 block text-sm font-medium text-slate-700"
        >
          Nama Kebiasaan
        </label>
        <input
          id="habit-name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="Contoh: Latihan Soal 30 Menit"
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="habit-category"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Kategori
          </label>
          <select
            id="habit-category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
          >
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="habit-target"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Target / Minggu (1–7)
          </label>
          <input
            id="habit-target"
            name="weeklyTarget"
            type="number"
            min="1"
            max="7"
            value={formData.weeklyTarget}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="habit-status"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Status
          </label>
          <select
            id="habit-status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
          >
            <option value="Aktif">Aktif</option>
            <option value="Selesai">Selesai</option>
          </select>
        </div>
      </div>

      <label className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
        <input
          type="checkbox"
          name="weeklyGoal"
          checked={formData.weeklyGoal}
          onChange={handleChange}
          className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
        />
        Jadikan prioritas Target Mingguan (fitur unggulan)
      </label>

      <button
        type="submit"
        className="w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 sm:w-auto"
      >
        {editingHabit ? "Simpan Perubahan" : "Tambah Kebiasaan"}
      </button>
    </form>
  );
}
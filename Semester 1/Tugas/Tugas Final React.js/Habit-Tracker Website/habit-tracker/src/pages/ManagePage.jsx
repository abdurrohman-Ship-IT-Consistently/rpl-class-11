import { HabitCard } from "../components/HabitCard";
import { HabitForm } from "../components/HabitForm";

export function ManagePage({
  habits,
  editingHabit,
  onStartEdit,
  onCancelEdit,
  onSubmitHabit,
  onDeleteHabit,
  onToggleGoal,
}) {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Kelola Kebiasaan</h1>
        <p className="mt-1 text-sm text-slate-600">
          Tambah kebiasaan baru, ubah data yang sudah ada, atau hapus item dengan konfirmasi.
        </p>
      </div>

      <HabitForm
        editingHabit={editingHabit}
        onSubmitHabit={onSubmitHabit}
        onCancelEdit={onCancelEdit}
      />

      <div className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">
          Koleksi Kebiasaan ({habits.length})
        </h2>

        {habits.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
            Belum ada kebiasaan tersimpan. Isi form di atas untuk menambah data baru.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {habits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                showManageActions
                onToggleGoal={onToggleGoal}
                onEdit={onStartEdit}
                onDelete={onDeleteHabit}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
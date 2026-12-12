import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { Link } from "react-router-dom";
import { HabitCard } from "../components/HabitCard";
import { StatCard } from "../components/StatCard";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const CATEGORIES = ["Belajar", "Kesehatan", "Kebugaran", "Produktivitas"];

export function DashboardPage({ habits, onToggleGoal }) {
  const totalHabits = habits.length;
  const completedCount = habits.filter((item) => item.status === "Selesai").length;
  const weeklyGoalCount = habits.filter((item) => item.weeklyGoal).length;
  const completionPercent =
    totalHabits > 0 ? Math.round((completedCount / totalHabits) * 100) : 0;

  const categoryCounts = CATEGORIES.map(
    (category) => habits.filter((item) => item.category === category).length
  );

  const chartData = {
    labels: CATEGORIES,
    datasets: [
      {
        label: "Jumlah Kebiasaan",
        data: categoryCounts,
        backgroundColor: [
          "rgba(2, 132, 199, 0.78)",
          "rgba(13, 148, 136, 0.78)",
          "rgba(234, 88, 12, 0.78)",
          "rgba(124, 58, 237, 0.78)",
        ],
        borderColor: [
          "rgb(2, 132, 199)",
          "rgb(13, 148, 136)",
          "rgb(234, 88, 12)",
          "rgb(124, 58, 237)",
        ],
        borderWidth: 1,
        borderRadius: 10,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
          precision: 0,
        },
      },
    },
  };

  const priorityHabits = habits.filter((item) => item.weeklyGoal);

  return (
    <section className="space-y-6">
      {/* Hero & Progress Tujuan */}
      <div className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-white via-white to-indigo-50/70 p-6 shadow-xs sm:p-7">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-800">
              Tujuan Aplikasi: Konsistensi Rutinitas Harian & Mingguan
            </span>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Bangun Kebiasaan Baik Tanpa Beban Berlebih
            </h1>
            <p className="text-sm leading-relaxed text-slate-600">
              Kelola daftar kebiasaan, tandai prioritas{" "}
              <strong className="font-semibold text-slate-900">
                Target Mingguan
              </strong>
              , dan pantau sebaran kategori secara langsung.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/manage"
              className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-700"
            >
              + Tambah / Kelola
            </Link>
            <Link
              to="/explore"
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Jelajahi Daftar
            </Link>
          </div>
        </div>

        {/* Indikator progres visual */}
        <div className="mt-6 border-t border-slate-200/70 pt-4">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-600">
              Capaian Status Selesai ({completedCount} dari {totalHabits} kebiasaan)
            </span>
            <span className="text-indigo-700">{completionPercent}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-300"
              style={{ width: `${completionPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* 3 Kartu Statistik */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="Total Kebiasaan"
          value={totalHabits}
          helperText="Semua kebiasaan aktif dan selesai"
          accent="default"
        />
        <StatCard
          title="Selesai"
          value={completedCount}
          helperText={`${completionPercent}% dari total koleksi`}
          accent="success"
        />
        <StatCard
          title="Target Mingguan"
          value={weeklyGoalCount}
          helperText="Kebiasaan prioritas minggu ini"
          accent="goal"
        />
      </div>

      {/* Grafik Chart.js */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-4 flex flex-col justify-between gap-1 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Sebaran Kebiasaan per Kategori
            </h2>
            <p className="text-xs text-slate-500">
              Otomatis memperbarui jumlah saat data ditambah, diedit, atau dihapus.
            </p>
          </div>
        </div>

        {totalHabits === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 py-10 text-center text-sm text-slate-500">
            Belum ada data kebiasaan untuk divisualisasikan pada grafik.
          </div>
        ) : (
          <div className="h-64 w-full sm:h-72">
            <Bar data={chartData} options={chartOptions} />
          </div>
        )}
      </div>

      {/* Sorotan Fitur Unik */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Fokus Target Mingguan
            </h2>
            <p className="text-xs text-slate-500">
              Kebiasaan yang kamu tandai sebagai prioritas utama minggu ini.
            </p>
          </div>
          <Link
            to="/explore"
            className="text-xs font-semibold text-indigo-600 hover:underline"
          >
            Lihat semua →
          </Link>
        </div>

        {priorityHabits.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
            Belum ada kebiasaan yang ditandai sebagai Target Mingguan.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {priorityHabits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                onToggleGoal={onToggleGoal}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
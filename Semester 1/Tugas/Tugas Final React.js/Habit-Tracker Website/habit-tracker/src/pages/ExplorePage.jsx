import { useEffect, useState } from "react";
import { HabitCard } from "../components/HabitCard";
import { SearchBar } from "../components/SearchBar";

const CATEGORIES = ["Belajar", "Kesehatan", "Kebugaran", "Produktivitas"];

export function ExplorePage({ habits, onToggleGoal }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedStatus, setSelectedStatus] = useState("Semua");

  const [apiTodos, setApiTodos] = useState([]);
  const [isLoadingApi, setIsLoadingApi] = useState(true);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadInspirationTodos() {
      setIsLoadingApi(true);
      setApiError("");

      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/todos?_limit=4",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`HTTP status ${response.status}`);
        }

        const data = await response.json();
        setApiTodos(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setApiError(
            "Gagal memuat inspirasi tugas dari API. Data kebiasaan lokal tetap aman digunakan."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoadingApi(false);
        }
      }
    }

    loadInspirationTodos();

    return () => controller.abort();
  }, []);

  const filteredHabits = habits.filter((habit) => {
    const matchesSearch = habit.name
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());
    const matchesCategory =
      selectedCategory === "Semua" || habit.category === selectedCategory;
    const matchesStatus =
      selectedStatus === "Semua" || habit.status === selectedStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  function handleResetFilters() {
    setSearchQuery("");
    setSelectedCategory("Semua");
    setSelectedStatus("Semua");
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Eksplorasi & Daftar Kebiasaan
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Cari kebiasaan berdasarkan nama, saring kategori atau status, dan buka detail tiap item.
        </p>
      </div>

      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        categories={CATEGORIES}
      />

      {filteredHabits.length === 0 ? (
        <div className="space-y-3 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="text-sm font-medium text-slate-700">
            Tidak ada kebiasaan yang cocok dengan pencarian atau filter saat ini.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredHabits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onToggleGoal={onToggleGoal}
            />
          ))}
        </div>
      )}

      {/* Panel terpisah untuk API publik tanpa API key */}
      <aside className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Inspirasi Tugas Eksternal (JSONPlaceholder)
          </h2>
          <p className="text-xs text-slate-500">
            Data contoh dari API publik baca-saja — terpisah dari koleksi kebiasaan lokal.
          </p>
        </div>

        {isLoadingApi && (
          <p className="text-sm text-slate-500">Memuat inspirasi tugas...</p>
        )}

        {!isLoadingApi && apiError && (
          <div
            role="alert"
            className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700"
          >
            {apiError}
          </div>
        )}

        {!isLoadingApi && !apiError && (
          <ul className="divide-y divide-slate-100">
            {apiTodos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center justify-between gap-3 py-2.5 text-sm"
              >
                <span className="text-slate-700">{todo.title}</span>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    todo.completed
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {todo.completed ? "Selesai" : "Contoh"}
                </span>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </section>
  );
}
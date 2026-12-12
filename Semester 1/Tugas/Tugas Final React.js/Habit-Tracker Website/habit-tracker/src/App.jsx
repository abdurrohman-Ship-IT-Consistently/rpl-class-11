import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { initialHabits } from "./data/initialHabits";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { Navbar } from "./components/Navbar";
import { AboutPage } from "./pages/AboutPage";
import { DashboardPage } from "./pages/DashboardPage";
import { DetailPage } from "./pages/DetailPage";
import { ExplorePage } from "./pages/ExplorePage";
import { ManagePage } from "./pages/ManagePage";
import { NotFoundPage } from "./pages/NotFoundPage";

const STORAGE_KEY = "habit_tracker_habits_v1";

export function App() {
  const [habits, setHabits] = useLocalStorage(STORAGE_KEY, initialHabits);
  const [editingHabit, setEditingHabit] = useState(null);

  function handleAddHabit(newHabitData) {
    const newHabit = {
      id: `habit-${Date.now()}`,
      ...newHabitData,
    };

    setHabits((prev) => [...prev, newHabit]);
  }

  function handleUpdateHabit(updatedHabitData) {
    if (!editingHabit) return;

    setHabits((prev) =>
      prev.map((item) =>
        item.id === editingHabit.id ? { ...item, ...updatedHabitData } : item
      )
    );
    setEditingHabit(null);
  }

  function handleDeleteHabit(habitToDelete) {
    const isConfirmed = window.confirm(
      `Hapus kebiasaan "${habitToDelete.name}"?`
    );
    if (!isConfirmed) return;

    setHabits((prev) => prev.filter((item) => item.id !== habitToDelete.id));

    if (editingHabit?.id === habitToDelete.id) {
      setEditingHabit(null);
    }
  }

  function handleToggleWeeklyGoal(habitId) {
    setHabits((prev) =>
      prev.map((item) =>
        item.id === habitId ? { ...item, weeklyGoal: !item.weeklyGoal } : item
      )
    );
  }

  function handleStartEdit(habit) {
    setEditingHabit(habit);
  }

  function handleCancelEdit() {
    setEditingHabit(null);
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />

        <main className="mx-auto max-w-6xl px-4 py-6">
          <Routes>
            <Route
              path="/"
              element={
                <DashboardPage
                  habits={habits}
                  onToggleGoal={handleToggleWeeklyGoal}
                />
              }
            />
            <Route
              path="/explore"
              element={
                <ExplorePage
                  habits={habits}
                  onToggleGoal={handleToggleWeeklyGoal}
                />
              }
            />
            <Route
              path="/explore/:id"
              element={
                <DetailPage
                  habits={habits}
                  onToggleGoal={handleToggleWeeklyGoal}
                />
              }
            />
            <Route
              path="/manage"
              element={
                <ManagePage
                  habits={habits}
                  editingHabit={editingHabit}
                  onStartEdit={handleStartEdit}
                  onCancelEdit={handleCancelEdit}
                  onSubmitHabit={editingHabit ? handleUpdateHabit : handleAddHabit}
                  onDeleteHabit={handleDeleteHabit}
                  onToggleGoal={handleToggleWeeklyGoal}
                />
              }
            />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
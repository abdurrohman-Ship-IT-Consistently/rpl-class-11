import StudentList from "./components/StudentList";
import StudentVoting from "./components/StudentVoting";
import "./App.css";

function App() {
  return (
    <main className="app">
      <h1>React Journey App</h1>
      <StudentList />
      <StudentVoting />
    </main>
  );
}

export default App;
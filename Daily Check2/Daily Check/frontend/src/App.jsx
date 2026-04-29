import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Temperature from "./pages/Temperature";
import Tasks from "./pages/Tasks";

export default function App() {
  return (
    <Router>
      <nav style={{ padding: 20, background: "#111", color: "#fff" }}>
        <Link to="/" style={{ marginRight: 20 }}>Home</Link>
        <Link to="/temperature" style={{ marginRight: 20 }}>Temperatura</Link>
        <Link to="/tasks">Tarefas</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/temperature" element={<Temperature />} />
        <Route path="/tasks" element={<Tasks />} />
      </Routes>
    </Router>
  );
}
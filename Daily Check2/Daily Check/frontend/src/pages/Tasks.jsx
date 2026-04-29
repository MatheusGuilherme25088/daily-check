import { useState, useEffect } from "react";
import axios from "axios";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    startDate: "",
    endDate: ""
  });

  const carregar = () => {
    axios.get("http://localhost:3001/tasks")
      .then(res => setTasks(res.data));
  };

  useEffect(() => carregar(), []);

  const salvar = async () => {
    await axios.post("http://localhost:3001/tasks", form);
    setModal(false);
    carregar();
  };

  return (
    <div style={{ padding: 20 }}>
      <button onClick={() => setModal(true)}>Nova Tarefa</button>

      <ul>
        {tasks.map(t => <li key={t.id}>{t.title}</li>)}
      </ul>

      {modal && (
        <div>
          <input placeholder="Nome" onChange={e => setForm({ ...form, title: e.target.value })} />
          <input placeholder="Descrição" onChange={e => setForm({ ...form, description: e.target.value })} />
          <input type="date" onChange={e => setForm({ ...form, startDate: e.target.value })} />
          <input type="date" onChange={e => setForm({ ...form, endDate: e.target.value })} />

          <button onClick={salvar}>Salvar</button>
        </div>
      )}
    </div>
  );
}
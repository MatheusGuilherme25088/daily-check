import { useState } from "react";
import axios from "axios";

export default function Temperature() {
  const [city, setCity] = useState("");
  const [temp, setTemp] = useState(null);

  const buscar = async () => {
    const apiKey = "SUA_API_KEY";
    const res = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    setTemp(res.data.main.temp);
  };

  return (
    <div style={{ padding: 20 }}>
      <input onChange={e => setCity(e.target.value)} placeholder="Cidade" />
      <button onClick={buscar}>Buscar</button>

      {temp && <h2>{temp}°C</h2>}
    </div>
  );
}
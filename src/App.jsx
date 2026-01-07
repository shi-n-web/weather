import { useState } from "react";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function fetchWeather() {
    if (!city.trim()) {
      setError("都市名を入力してください");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await fetch(
        `/.netlify/functions/weather?city=${encodeURIComponent(city)}`
      );

      if (!res.ok) throw new Error(`HTTP error ${res.status}`);

      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    fetchWeather();
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>天気アプリ</h1>

      <form onSubmit={handleSubmit}>
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="都市名を入力 (例: Tokyo, Yokohama)"
        />
        <button type="submit">検索</button>
      </form>

      {loading && <p>読み込み中...</p>}
      {error && <p style={{ color: "red" }}>エラー: {error}</p>}

      {weather && (
        <div style={{ marginTop: 20 }}>
          <h2>{weather.name}</h2>
          <p>天気：{weather.weather[0].description}</p>
          <p>気温：{weather.main.temp} ℃</p>
          <p>湿度：{weather.main.humidity} %</p>
        </div>
      )}
    </div>
  );
}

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
      const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&units=metric&lang=ja&appid=${API_KEY}`
      );

      if (!res.ok) throw new Error("天気情報を取得できませんでした");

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
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: 60,
        fontFamily: "sans-serif",
      }}
    >
      <h1>天気アプリ</h1>

      {/* 入力フォーム */}
      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="都市名（Tokyo など）"
          style={{
            padding: 8,
            marginRight: 8,
            width: 180,
          }}
        />
        <button
          type="submit"
          style={{
            padding: "8px 16px",
            cursor: "pointer",
          }}
        >
          検索
        </button>
      </form>

      {loading && <p>読み込み中...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* 天気表示 */}
      {weather && (
        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: 8,
            padding: 20,
            width: 260,
            textAlign: "center",
          }}
        >
          <h2>{weather.name}</h2>

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather"
          />

          <p>天気：{weather.weather[0].description}</p>
          <p>気温：{weather.main.temp} ℃</p>
          <p>湿度：{weather.main.humidity} %</p>
        </div>
      )}
    </div>
  );
}

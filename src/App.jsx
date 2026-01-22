import { useState } from "react";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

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

  // 温度に応じた色
  function tempColor(temp) {
    if (temp >= 30) return "#f44336"; 
    if (temp >= 20) return "#ff9800";
    if (temp >= 10) return "#4caf50";
    return "#03a9f4"; // 青
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>🌤 天気検索アプリ</h1>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="都市名（例：Tokyo）"
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            🔍 検索
          </button>
        </form>

        {loading && <p>読み込み中...</p>}
        {error && <p style={styles.error}>{error}</p>}

        {weather && (
          <div style={styles.result}>
            <h2>{weather.name}</h2>
            <div style={styles.weatherRow}>
              <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt={weather.weather[0].description}
                style={{ width: "60px", height: "60px" }}
              />
              <p style={{ fontSize: "18px", marginLeft: "10px" }}>
                {weather.weather[0].description}
              </p>
            </div>
            <p style={{ color: tempColor(weather.main.temp), fontWeight: "bold" }}>
              気温：{weather.main.temp} ℃
            </p>
            <div style={styles.humidityWrapper}>
              <p>湿度：{weather.main.humidity}%</p>
              <div style={styles.humidityBar}>
                <div
                  style={{
                    ...styles.humidityFill,
                    width: `${weather.main.humidity}%`,
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e3f2fd",
    margin: 0,
    padding: 0,
  },
  card: {
    width: "95%",
    maxWidth: "400px",
    padding: "30px",
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  title: {
    marginBottom: "20px",
  },
  form: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
    width: "100%",
    flexWrap: "wrap", 
    marginBottom: "15px",
  },
  input: {
    flex: "1 1 150px",
    padding: "8px",
    fontSize: "16px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    boxSizing: "border-box",
  },
  button: {
    padding: "8px 14px",
    fontSize: "16px",
    cursor: "pointer",
    borderRadius: "4px",
    border: "none",
    backgroundColor: "#2196f3",
    color: "#fff",
    flexShrink: 0,
  },
  result: {
    marginTop: "20px",
    padding: "15px",
    backgroundColor: "#f5f5f5",
    borderRadius: "8px",
    width: "100%",
    textAlign: "center",
  },
  weatherRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  humidityWrapper: {
    marginTop: "10px",
    width: "100%",
  },
  humidityBar: {
    width: "100%",
    height: "10px",
    backgroundColor: "#ddd",
    borderRadius: "5px",
    marginTop: "4px",
  },
  humidityFill: {
    height: "100%",
    backgroundColor: "#03a9f4",
    borderRadius: "5px 0 0 5px",
  },
  error: {
    color: "red",
    marginTop: "10px",
  },
};

export default async (req) => {
  try {
    const url = new URL(req.url, "http://localhost");
    const city = url.searchParams.get("city");

    if (!city || !city.trim()) {
      return new Response(JSON.stringify({ error: "city is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const API_KEY = process.env.OPENWEATHER_API_KEY;

    if (!API_KEY) {
      return new Response(JSON.stringify({ error: "API key not set" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
      )}&units=metric&lang=ja&appid=${API_KEY}`
    );

    if (!res.ok) {
      return new Response(
        JSON.stringify({ error: `OpenWeather error ${res.status}` }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const data = await res.json();

    return new Response(JSON.stringify(data), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};

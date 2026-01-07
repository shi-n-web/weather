export default async (req) => {
  const params = new URL(req.url).searchParams;
  const city = params.get("city");

  if (!city) {
    return new Response(JSON.stringify({ error: "city is required" }), {
      status: 400,
    });
  }

  const API_KEY = process.env.OPENWEATHER_API_KEY;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    city
  )}&units=metric&lang=ja&appid=${API_KEY}`;

  const res = await fetch(url);

  if (!res.ok) {
    return new Response(
      JSON.stringify({ error: `OpenWeather error ${res.status}` }),
      { status: 500 }
    );
  }

  const data = await res.json();

  return new Response(JSON.stringify(data), {
    headers: { "Content-Type": "application/json" },
  });
};

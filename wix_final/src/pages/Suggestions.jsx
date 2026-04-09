import { useState, useEffect } from "react";
import { Sparkles, RefreshCw, Thermometer, Wind, Droplets } from "lucide-react";

const OUTFIT_IMG =
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=75";

const g = "var(--gold)";
const w90 = "var(--white-90)";
const w60 = "var(--white-60)";
const w30 = "var(--white-30)";

export default function Suggestions() {

  const [outfitSuggestions, setOutfitSuggestions] = useState([]);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);

  const fetchSuggestions = () => {
    fetch("http://127.0.0.1:5000/recommend")
      .then((res) => res.json())
      .then((data) => {
        setWeather(data.weather || null);
        setOutfitSuggestions(data.recommendations || []);
      })
      .catch((err) => console.log(err));
  };

  const fetchForecast = () => {
    fetch("http://127.0.0.1:5000/forecast")
      .then((res) => res.json())
      .then((data) => {
        setForecast(data.forecast || []);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchSuggestions();
    fetchForecast();
  }, []);

  return (
    <div className="page-container" style={{ background: "#f7f1e6" }}>
      <div className="max-w-4xl mx-auto px-4 py-10 sm:px-6 lg:px-8">

        {/* HEADER */}
        <div className="text-center mb-14 animate-fade-up">
          <div className="w-10 h-px mx-auto mb-8" style={{ background: "var(--accent)" }} />

          <span className="badge-accent mb-5 inline-flex" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
            <Sparkles className="w-3 h-3" /> AI Recommendations
          </span>

          <h1
            className="mt-4 leading-[0.88] tracking-[-0.01em]"
            style={{
              fontSize: "clamp(42px,7.5vw,80px)",
              fontFamily: "'Barlow Condensed',sans-serif",
              fontWeight: 900,
              color: "#1e2a42",
              textTransform: "uppercase",
            }}
          >
            Today's
            <br />
            <span style={{ color: "#b07030" }}>Outfit Suggestions</span>
          </h1>

          <p
            className="mt-4 text-[14px] max-w-md mx-auto leading-relaxed"
            style={{ color: w60 }}
          >
            Personalized outfit ideas based on weather and comfort.
          </p>
        </div>

        {/* WEATHER PANEL */}
        <div
          className="animate-fade-up-1 mb-6 p-7"
          style={{
            background: "var(--surface-2)",
            border: "1px solid var(--border)",
            boxShadow: "var(--shadow)",
          }}
        >
          <div className="flex gap-10 justify-center">

            <div className="text-center">
              <Thermometer className="w-4 h-4 mx-auto mb-2" style={{ color: "var(--accent)" }} />
              <div style={{ color: "var(--text)" }}>
                {weather?.temperature != null ? `${weather.temperature.toFixed(1)}°C` : "--"}
              </div>
              <div style={{ color: w30, fontSize: "12px" }}>Temperature</div>
            </div>

            <div className="text-center">
              <Wind className="w-4 h-4 mx-auto mb-2" style={{ color: "var(--accent)" }} />
              <div style={{ color: "var(--text)" }}>
                {weather?.condition ? `${weather.condition}` : "n/a"}
              </div>
              <div style={{ color: "var(--text-soft)", fontSize: "12px" }}>Condition</div>
            </div>

            <div className="text-center">
              <Droplets className="w-4 h-4 mx-auto mb-2" style={{ color: "var(--accent)" }} />
              <div style={{ color: "var(--text)" }}>
                {weather?.humidity != null ? `${weather.humidity}%` : "--"}
              </div>
              <div style={{ color: "var(--text-soft)", fontSize: "12px" }}>Humidity</div>
            </div>

          </div>
        </div>

        {/* DAILY FORECAST PANEL */}
        <div
          className="animate-fade-up-2 mb-6 p-6"
          style={{
            background: "var(--surface)",
            border: "1px solid rgba(200,169,110,0.10)",
            borderRadius: "16px",
          }}
        >
          <h2 className="text-lg font-bold mb-4" style={{ fontFamily: "'Barlow Condensed',sans-serif", color: "var(--text)" }}>
            5-Day Weather Forecast
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {forecast.length === 0 ? (
              <div className="col-span-2 text-sm text-slate-500">Forecast not available yet.</div>
            ) : (
              forecast.map((day, index) => (
                <div key={index} className="rounded-lg border border-slate-200 bg-white p-3 text-center">
                  <div className="text-xs text-slate-400">{new Date(day.date).toLocaleDateString()}</div>
                  <div className="font-bold text-sm mt-1">{day.condition}</div>
                  <div className="mt-1 text-sm">{day.temp_min.toFixed(1)}° / {day.temp_max.toFixed(1)}°</div>
                  <div className="text-xs text-slate-500 mt-1">Humidity {day.humidity ?? "--"}%</div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* OUTFIT CARDS */}
        <div
          className="animate-fade-up-3 mb-6 p-8"
          style={{
            background: "var(--surface)",
            border: "1px solid rgba(200,169,110,0.10)",
          }}
        >
          <div className="flex justify-between mb-8">

            <h2
              className="text-[22px] font-bold uppercase"
              style={{ fontFamily: "'Barlow Condensed',sans-serif", color: "var(--text)" }}
            >
              Recommended Outfit
            </h2>

            <button
              onClick={fetchSuggestions}
              className="rounded-lg border border-[#d9c5a8] bg-[#f4e7d4] px-4 py-2 text-xs font-semibold text-[#5b4a35] transition hover:bg-[#e9d9c0]"
            >
              <RefreshCw className="w-3 h-3" /> Refresh
            </button>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

            {outfitSuggestions.length === 0 ? (
              <div className="p-6 text-center" style={{ color: "var(--text-soft)" }}>
                No recommendations available yet. Please upload wardrobe items and refresh.
              </div>
            ) : (
              outfitSuggestions.map((item, index) => {
                const imageUrl = item.image_url || OUTFIT_IMG;
                return (
                  <div key={index} className="p-6" style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "16px" }}>
                    <img src={imageUrl} alt={item.clothing || "Outfit"} className="w-full h-36 object-cover rounded-lg" />
                    <h3 className="text-[18px] font-bold mt-3" style={{ fontFamily: "'Barlow Condensed',sans-serif", color: "var(--text)" }}>
                      {item.clothing || "Suggested item"}
                    </h3>
                    <p style={{ color: "var(--text-muted)", fontSize: "13px" }}>
                      Trend score: {item.trend != null ? item.trend.toFixed(2) : "N/A"}
                    </p>
                    <p style={{ color: "var(--text-muted)", fontSize: "13px" }}>
                      Weather match: {item.weather_score != null ? item.weather_score.toFixed(2) : "N/A"}
                    </p>
                    <p style={{ color: "var(--text-muted)", fontSize: "13px" }}>
                      Combined score: {item.combined_score != null ? item.combined_score.toFixed(2) : "N/A"}
                    </p>
                    <p style={{ color: "var(--text-muted)", fontSize: "13px" }}>
                      Occasion: {item.occasion || "-"}
                    </p>
                  </div>
                );
              })
            )}

          </div>
        </div>

      </div>
    </div>
  );
}
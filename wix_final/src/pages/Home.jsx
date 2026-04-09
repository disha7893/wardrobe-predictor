import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import {
  Home as HomeIcon,
  UploadCloud,
  Layers,
  Sparkles,
  User,
  LogOut,
  Feather,
  Shirt,
  CloudRain,
  Sun,
  Umbrella,
  Github,
  Mail,
  Instagram,
  Twitter,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const featureCards = [
  {
    icon: UploadCloud,
    title: "Upload Clothes",
    desc: "Add wardrobe items once and keep them all in one smart digital closet.",
    color: "from-violet-400 to-indigo-500",
  },
  {
    icon: Layers,
    title: "AI Clothing Detection",
    desc: "AI detects color, type, season, and style tags automatically.",
    color: "from-cyan-400 to-blue-500",
  },
  {
    icon: Sparkles,
    title: "Weather-Based Suggestions",
    desc: "Outfit recommendations that match local weather and your taste.",
    color: "from-amber-400 to-orange-500",
  },
];

const outfitPreviews = [
  { name: "Casual Look", tags: ["casual", "everyday", "office"], icon: Sun, image: "/images/outfit_casual.jpg" },
  { name: "Summer Comfort", tags: ["summer", "light", "beach"], icon: Feather, image: "/images/outfit_summer.jpg" },
  { name: "Rain Ready", tags: ["rain", "layers", "cozy"], icon: Umbrella, image: "/images/outfit_rain.jpg" },
];

const wardrobeSamples = [
  "#fefce8",
  "#dbf4ff",
  "#ffedd5",
  "#ede9fe",
  "#d1fae5",
  "#fee2e2",
  "#e0f2fe",
  "#fef3c7",
];

export default function Home() {
  const [weather, setWeather] = useState({ temperature: null, condition: null });
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  async function handleLogout() {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (err) {
      console.error("Logout failed:", err);
    }
  }

  useEffect(() => {
    fetch("http://127.0.0.1:5000/recommend")
      .then((res) => res.json())
      .then((data) => {
        if (data.weather) {
          setWeather({
            temperature: data.weather.temperature,
            condition: data.weather.condition,
          });
        }
      })
      .catch((err) => console.error("Weather fetch failed", err));
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7f1e6] text-slate-900">
      <div className="pointer-events-none absolute -left-28 -top-24 h-60 w-60 rounded-full bg-fuchsia-200/60 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-40 h-80 w-80 rounded-full bg-sky-300/40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-200/40 blur-3xl" />

      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/70 backdrop-blur-sm">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <Link to="/" className="flex items-center gap-2 text-2xl font-black text-[#3e2f21]" style={{ fontFamily: "'Playfair Display', serif" }}>
            <HomeIcon className="h-6 w-6" /> AI Wardrobe
          </Link>

          <ul className="hidden items-center gap-8 text-sm font-semibold text-slate-700 md:flex">
            <li>
              <Link to="/" className="transition hover:text-indigo-600">Home</Link>
            </li>
            <li>
              <Link to="/upload" className="transition hover:text-indigo-600">Upload</Link>
            </li>
            <li>
              <Link to="/wardrobe" className="transition hover:text-indigo-600">Wardrobe</Link>
            </li>
            <li>
              <Link to="/suggestions" className="transition hover:text-indigo-600">Suggestions</Link>
            </li>
          </ul>

          <div className="flex items-center gap-4">
            <Link
              to={currentUser ? "/wardrobe" : "/login"}
              className="hidden items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm backdrop-blur transition hover:bg-white md:flex"
            >
              <User className="h-4 w-4 text-indigo-500" />
              <span>Hi, {currentUser?.displayName || currentUser?.email?.split("@")[0] || "Styler"}</span>
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3 py-1.5 text-sm font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50"
            >
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8" style={{ backgroundImage: "linear-gradient(180deg, rgba(247,241,230,0.8), rgba(242,231,212,0.8)), url('https://www.transparenttextures.com/patterns/old-map.png')" }}>
        <section className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-flex items-center rounded-full border border-[#d9c5a8] bg-[#fff4e8] px-3 py-1 text-xs font-semibold text-[#8b6a4a]">AI-Powered Styling</span>
            <h1 className="mt-5 text-6xl font-black leading-tight tracking-tight text-[#2a2a2a] sm:text-7xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              Build Your Outfit
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#5f4d3f]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              Style your wardrobe with smart AI guidance. Discover coordinated looks from your existing clothes and elevate your day.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/upload"
                className="inline-flex items-center justify-center rounded-xl bg-[#9b8161] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#8b7253]"
              >
                Upload Image
              </Link>
              <Link
                to="/wardrobe"
                className="inline-flex items-center justify-center rounded-xl border border-[#8b6a4a] bg-[#fff7ed] px-6 py-3 text-sm font-semibold text-[#5f4d3f] transition hover:bg-[#f3e5d3]"
              >
                See Your Wardrobe
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-3 text-xs text-[#926f4f]">
              <div className="h-7 w-7 rounded-full bg-[#f0e1ca]" />
              <div className="h-7 w-7 rounded-full bg-[#e8d5b7]" />
              <div className="h-7 w-7 rounded-full bg-[#e0c9a0]" />
              <div className="h-7 w-7 rounded-full bg-[#d8bc89]" />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="relative rounded-3xl border border-[#d8c4af] bg-white p-2 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80"
              alt="Wardrobe collection"
              className="h-[460px] w-full rounded-2xl object-cover"
              onError="this.src='https://images.unsplash.com/photo-1520975914109-2dd93db86e37?auto=format&fit=crop&w=1200&q=80'"
            />
            <div className="absolute left-5 top-5 rounded-xl bg-white/90 px-4 py-2 shadow-sm">
              <div className="text-sm font-semibold text-[#5f4d3f]">Today's weather</div>
              <div className="text-lg font-bold text-[#3b3228]">
                {weather.temperature != null && weather.condition
                  ? `${weather.temperature.toFixed(1)}°C, ${weather.condition}`
                  : "Loading..."}
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-[#f7f1e6] py-8 text-center text-xs text-slate-600">
        <p>© {new Date().getFullYear()} AI Wardrobe — a streamlined wardrobe experience with vintage-inspired calm.</p>
      </footer>
    </div>
  );
}

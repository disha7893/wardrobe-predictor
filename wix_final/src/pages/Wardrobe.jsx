import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { Link } from "react-router-dom";

const IMAGE_PLACEHOLDER = "https://images.unsplash.com/photo-1542060742-4b07e4f0955c?auto=format&fit=crop&w=600&q=72";
const categoryImages = {
  top: "https://images.unsplash.com/photo-1521335629791-ce4aec67dd87?auto=format&fit=crop&w=600&q=72",
  bottom: "https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=600&q=72",
  outerwear: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=72",
  dress: "https://images.unsplash.com/photo-1535914254981-b5012eebbd15?auto=format&fit=crop&w=600&q=72",
  default: IMAGE_PLACEHOLDER,
};

const typeImageMap = {
  "t-shirt": "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1000&q=80",
  "shirt": "https://images.unsplash.com/photo-1562158070-0c93dfecf176?auto=format&fit=crop&w=1000&q=80",
  "jeans": "https://images.unsplash.com/photo-1520975914109-2dd93db86e37?auto=format&fit=crop&w=1000&q=80",
  "jacket": "https://images.unsplash.com/photo-1520975914109-2dd93db86e37?auto=format&fit=crop&w=1000&q=80",
  "dress": "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1000&q=80",
  "shoes": "https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=1000&q=80",
  "skirt": "https://images.unsplash.com/photo-1535914254981-b5012eebbd15?auto=format&fit=crop&w=1000&q=80",
  "coat": "https://images.unsplash.com/photo-1522383226-ffd6e2450d6e?auto=format&fit=crop&w=1000&q=80",
  "sweater": "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1000&q=80",
  "shorts": "https://images.unsplash.com/photo-1542060742-4b07e4f0955c?auto=format&fit=crop&w=1000&q=80",
  "blouse": "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1000&q=80",
  "pants": "https://images.unsplash.com/photo-1520975914109-2dd93db86e37?auto=format&fit=crop&w=1000&q=80",
  "accessory": "https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=1000&q=80",
};
const g = "var(--gold)";
const w60 = "var(--white-60)";
const w30 = "var(--white-30)";

export default function Wardrobe() {
  const [wardrobe, setWardrobe] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchWardrobe = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("http://127.0.0.1:5000/wardrobe");
      const data = await response.json();
      setWardrobe(data);
    } catch (err) {
      console.error("Failed to load wardrobe:", err);
      setError("Could not load wardrobe items, please refresh.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWardrobe();
  }, []);

  const deleteItem = async (imageName) => {
    if (!window.confirm(`Delete ${imageName}? This cannot be undone.`)) return;

    try {
      const response = await fetch(`http://127.0.0.1:5000/wardrobe?image_name=${encodeURIComponent(imageName)}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const body = await response.json();
        throw new Error(body.error || "Delete failed");
      }

      setWardrobe(wardrobe.filter((item) => item.image !== imageName));
    } catch (err) {
      console.error("Delete failed:", err);
      window.alert(`Could not delete item: ${err.message}`);
    }
  };

  const totalItems = wardrobe.length;
  const uniqueCategories = Array.from(new Set(wardrobe.map((item) => item.type))).length;
  const recentUploads = Math.min(wardrobe.length, 5);

  return (
    <div className="page-container" style={{ background: "#f7f1e6" }}>
      <div className="max-w-6xl mx-auto px-4 py-10 sm:px-6 lg:px-8">

        {/* HEADER */}
        <div className="mb-14">
          <div className="mb-6 flex items-center gap-3">
            <span className="inline-flex items-center rounded-xl bg-[#f7e7d6] px-3 py-1 text-xs font-semibold text-[#b47748]">📦 YOUR COLLECTION</span>
            <span className="text-xs text-slate-500">Classic wardrobe control</span>
          </div>
          <h1 className="text-7xl font-black leading-tight tracking-tight text-[#1e2a42] sm:text-8xl" style={{ fontFamily: "'Barlow Condensed',sans-serif" }}>
            YOUR
            <br />
            WARDROBE
          </h1>
          <p className="mt-3 max-w-xl text-base text-slate-600">Browse your clothing collection organized by category, now with a timeless, editorial layout.</p>
        </div>

        {/* STATS BAR */}
        <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { value: wardrobe.length.toString(), label: "Total Items", icon: "👔" },
            { value: uniqueCategories.toString(), label: "Categories", icon: "🗂" },
            { value: recentUploads.toString(), label: "Recent Uploads", icon: "✨" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-[#e8d8c4] bg-white/80 p-5 text-center shadow-sm">
              <div className="text-2xl mb-2">{s.icon}</div>
              <div className="mb-1 text-4xl font-black text-[#1f2e43]" style={{ fontFamily: "'Barlow Condensed',sans-serif" }}>{s.value}</div>
              <p className="text-xs uppercase tracking-widest text-[#7c6e5d]">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Wardrobe Items (From backend) */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {loading ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white/80 p-8 text-center text-slate-400">
              Loading wardrobe items...
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white/80 p-8 text-center text-rose-500">
              {error}
            </div>
          ) : wardrobe.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white/80 p-8 text-center text-slate-400">
              No uploaded item found. Add via Upload page.
            </div>
          ) : (
            wardrobe.map((item, index) => {
              const normalizedType = item.type?.toLowerCase() || "";
              const imageUrl = item.image_url || typeImageMap[normalizedType] || categoryImages[normalizedType] || categoryImages.default;
              return (
                <div key={`${item.image || index}`} className="rounded-2xl border border-[#e8d8c4] bg-[#fffdf7] p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <img
                src={imageUrl}
                alt={item.item_type || item.type || "wardrobe item"}
                onError={(e) => {
                  e.target.onerror = null;
                  const fallback = typeImageMap[normalizedType] || categoryImages[normalizedType] || categoryImages.default;
                  e.target.src = fallback;
                }}
                className="w-full h-56 object-cover rounded-lg"
              />
                  <h3 className="mt-3 text-xl font-bold text-[#1f2e43]">{item.item_type || item.type || "Unknown"}</h3>
                  <p className="text-sm text-[#7c6e5d]">Color: {item.color || "—"}</p>
                  <p className="text-sm text-[#7c6e5d]">Occasion: {item.occasion || "—"}</p>
                  <p className="mt-1 text-xs text-[#ad9d85]">File: {item.image || "n/a"}</p>
                  <button
                    onClick={() => deleteItem(item.image)}
                    className="mt-3 w-full rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
                  >
                    Delete Outfit
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="mt-12 animate-fade-up-4">
          <p className="text-[13px]" style={{ color: w60 }}>
            Want smarter picks? <Link to="/suggestions" className="font-medium" style={{ color: g, textDecoration: "underline", textUnderlineOffset: "3px" }}>Top 3 AI suggestions</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

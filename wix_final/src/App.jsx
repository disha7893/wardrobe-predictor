import { useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import { AuthProvider }    from "./context/AuthContext";
import ProtectedRoute      from "./components/ProtectedRoute";

import Navbar      from "./components/Navbar";
import Home        from "./pages/Home";
import Upload      from "./pages/Upload";
import Wardrobe    from "./pages/Wardrobe";
import Suggestions from "./pages/Suggestions";
import Login       from "./pages/Login";
import Register    from "./pages/Register";
import NotFound    from "./pages/NotFound";

/* ── Unsplash editorial fashion images ─────────────────── */
const IMGS = {
  hero:  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=2000&q=80",
  sideL: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=500&q=65",
  sideR: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=500&q=65",
  cardA: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=380&q=68",
  cardB: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=450&q=65",
};

/* ─────────────────────────────────────────────────────────
   DarkUrbanBackground — purely decorative, no logic changes
───────────────────────────────────────────────────────── */
function DarkUrbanBackground() {
  const heroRef = useRef(null);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (heroRef.current) {
            const y = window.scrollY;
            heroRef.current.style.transform = `scale(1.06) translateY(${y * 0.22}px)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div id="dwbg" aria-hidden="true">
      <div id="dwbg-hero-clip">
        <div id="dwbg-hero" ref={heroRef}
          style={{ backgroundImage: `url("${IMGS.hero}")` }} />
      </div>
      <div className="dwbg-strip dwbg-strip-l"
        style={{ backgroundImage: `url("${IMGS.sideL}")` }} />
      <div className="dwbg-strip dwbg-strip-r"
        style={{ backgroundImage: `url("${IMGS.sideR}")` }} />
      <div className="dwbg-card dwbg-card-a"
        style={{ backgroundImage: `url("${IMGS.cardA}")` }}>
        <div className="dwbg-card-label">New Drop</div>
      </div>
      <div className="dwbg-card dwbg-card-b"
        style={{ backgroundImage: `url("${IMGS.cardB}")` }}>
        <div className="dwbg-card-label">Collection</div>
      </div>
      <div id="dwbg-scrim" />
      <div id="dwbg-grain" />
      <div className="dwbg-hline dwbg-hline-1" />
      <div className="dwbg-hline dwbg-hline-2" />
      <div className="dwbg-vline dwbg-vline-l" />
      <div className="dwbg-vline dwbg-vline-r" />
      <div className="dwbg-corner dwbg-corner-tl" />
      <div className="dwbg-corner dwbg-corner-tr" />
      <div className="dwbg-corner dwbg-corner-bl" />
      <div className="dwbg-corner dwbg-corner-br" />
      <span className="dwbg-ghost dwbg-ghost-1">FASHION</span>
      <span className="dwbg-ghost dwbg-ghost-2">CURATE</span>
      <div id="dwbg-fog" />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   GSAP page animations — no changes from original
───────────────────────────────────────────────────────── */
function PageAnimations() {
  const location = useLocation();
  useEffect(() => {
    let ctx;
    import("gsap").then(({ gsap }) => {
      ctx = gsap.context(() => {
        const targets = [
          "[data-g='line']","[data-g='badge']","[data-g='h1']",
          "[data-g='sub']","[data-g='cta']","[data-g='trust']"
        ];
        targets.forEach((sel, i) => {
          const els = document.querySelectorAll(sel);
          if (!els.length) return;
          gsap.fromTo(els,
            { y: 36, opacity: 0 },
            { y: 0, opacity: 1, duration: .95, delay: .20 + i * .13, ease: "power3.out" }
          );
        });
        const obs = new IntersectionObserver(entries => {
          entries.forEach(e => {
            if (e.isIntersecting) {
              gsap.fromTo(e.target,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: .85, ease: "power3.out" }
              );
              obs.unobserve(e.target);
            }
          });
        }, { threshold: 0.12 });
        document.querySelectorAll("[data-reveal]").forEach(el => {
          gsap.set(el, { y: 30, opacity: 0 });
          obs.observe(el);
        });
      });
    }).catch(() => {});
    return () => ctx?.revert?.();
  }, [location.pathname]);
  return null;
}

/* ─────────────────────────────────────────────────────────
   App — AuthProvider wraps everything so all pages and
   components can access auth state via useAuth().
───────────────────────────────────────────────────────── */
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <PageAnimations />
        <Navbar />
        <Routes>
          {/* ── Public routes ── */}
          <Route path="/"         element={<Home />} />
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ── Protected routes — require authentication ── */}
          <Route path="/upload"   element={
            <ProtectedRoute><Upload /></ProtectedRoute>
          } />
          <Route path="/wardrobe" element={
            <ProtectedRoute><Wardrobe /></ProtectedRoute>
          } />
          <Route path="/suggestions" element={
            <ProtectedRoute><Suggestions /></ProtectedRoute>
          } />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

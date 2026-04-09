import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Shirt, Home, Upload, Archive, Sparkles, Menu, X, LogOut, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const NAV = [
  { to: "/",            label: "Home",        icon: Home     },
  { to: "/upload",      label: "Upload",      icon: Upload   },
  { to: "/wardrobe",    label: "Wardrobe",    icon: Archive  },
  { to: "/suggestions", label: "Suggestions", icon: Sparkles },
];

export default function Navbar() {
  const loc                    = useLocation();
  const navigate               = useNavigate();
  const [open, setOpen]        = useState(false);
  const { currentUser, logout } = useAuth();

  async function handleLogout() {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (err) {
      console.error("Logout failed:", err);
    }
  }

  return (
    <nav className="navbar-glass fixed top-0 left-0 right-0 z-50">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between h-16">

          {/* ── Brand ── */}
          <Link to="/" onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 group">
            <span className="hidden sm:block"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "13px", fontWeight: 700,
                letterSpacing: ".14em", textTransform: "uppercase",
                color: "var(--white)",
              }}>
              Digital Wardrobe
            </span>
          </Link>

          {/* ── Desktop nav links ── */}
          <div className="hidden md:flex items-center gap-1">
            {NAV.map(({ to, label }) => {
              const active = loc.pathname === to;
              return (
                <Link key={to} to={to}
                  className="relative px-4 py-2 transition-all duration-200"
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: "12px", fontWeight: active ? 700 : 500,
                    letterSpacing: ".11em", textTransform: "uppercase",
                    color: active ? "var(--gold)" : "var(--white-60)",
                  }}
                  onMouseEnter={e => { if (!active) e.currentTarget.style.color = "var(--white)"; }}
                  onMouseLeave={e => { if (!active) e.currentTarget.style.color = "var(--white-60)"; }}
                >
                  {label}
                  {active && (
                    <span className="absolute bottom-0 left-4 right-4 h-px"
                      style={{ background: "var(--gold)", opacity: 0.7 }} />
                  )}
                </Link>
              );
            })}
          </div>

          {/* ── Right side: auth controls ── */}
          <div className="flex items-center gap-3">
            {currentUser ? (
              /* ── Logged-in state ── */
              <>
                {/* User display name / email pill */}
                <div className="hidden md:flex items-center gap-2 px-3 py-1.5"
                  style={{
                    background: "rgba(200,169,110,0.08)",
                    border: "1px solid rgba(200,169,110,0.20)",
                  }}>
                  <User className="w-3 h-3" style={{ color: "var(--gold)" }} />
                  <span style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: "11px", fontWeight: 600,
                    letterSpacing: ".08em", textTransform: "uppercase",
                    color: "var(--white-60)",
                    maxWidth: "120px",
                    overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                  }}>
                    {currentUser.displayName || currentUser.email.split("@")[0]}
                  </span>
                </div>

                {/* Logout button */}
                <button onClick={handleLogout}
                  className="hidden md:flex items-center gap-2 px-4 py-2 transition-all duration-200"
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: "11px", fontWeight: 600,
                    letterSpacing: ".11em", textTransform: "uppercase",
                    color: "var(--white-60)",
                    border: "1px solid rgba(255,255,255,0.10)",
                    background: "transparent",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = "#EF4444";
                    e.currentTarget.style.borderColor = "rgba(239,68,68,0.35)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = "var(--white-60)";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.10)";
                  }}
                  aria-label="Sign out">
                  <LogOut className="w-3.5 h-3.5" />
                  Logout
                </button>
              </>
            ) : (
              /* ── Logged-out state ── */
              <>
                <Link to="/login"
                  className="hidden md:flex items-center gap-2 px-4 py-2 transition-all duration-200"
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: "11px", fontWeight: 600,
                    letterSpacing: ".11em", textTransform: "uppercase",
                    color: "var(--white-60)",
                    border: "1px solid rgba(255,255,255,0.10)",
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = "var(--white)"}
                  onMouseLeave={e => e.currentTarget.style.color = "var(--white-60)"}
                >
                  Sign In
                </Link>
                <Link to="/register"
                  className="hidden md:flex btn-primary text-[11px] py-2 px-5">
                  Get Started
                </Link>
              </>
            )}

            {/* Hamburger */}
            <button onClick={() => setOpen(o => !o)}
              className="md:hidden w-8 h-8 flex items-center justify-center"
              style={{ color: "var(--white-60)" }}
              aria-label="Toggle menu">
              {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* ── Mobile menu ── */}
        {open && (
          <div className="md:hidden py-3 animate-fade-in"
            style={{ borderTop: "1px solid rgba(200,169,110,0.14)" }}>
            {NAV.map(({ to, label, icon: Icon }) => {
              const active = loc.pathname === to;
              return (
                <Link key={to} to={to} onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-2 py-3 transition-colors duration-150"
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: "12px", fontWeight: 600,
                    letterSpacing: ".12em", textTransform: "uppercase",
                    color: active ? "var(--gold)" : "var(--white-60)",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                  }}>
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </Link>
              );
            })}

            {/* Mobile auth links */}
            <div className="pt-3 flex flex-col gap-2">
              {currentUser ? (
                <>
                  <div className="flex items-center gap-2 px-2 py-2"
                    style={{ color: "var(--white-60)",
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: "11px", letterSpacing: ".08em" }}>
                    <User className="w-3.5 h-3.5" style={{ color: "var(--gold)" }} />
                    {currentUser.displayName || currentUser.email}
                  </div>
                  <button onClick={() => { handleLogout(); setOpen(false); }}
                    className="flex items-center gap-2 px-2 py-3 w-full text-left"
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: "12px", fontWeight: 600,
                      letterSpacing: ".12em", textTransform: "uppercase",
                      color: "#EF4444",
                      borderBottom: "1px solid rgba(255,255,255,0.06)",
                    }}>
                    <LogOut className="w-3.5 h-3.5" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setOpen(false)}
                    className="flex items-center gap-3 px-2 py-3"
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: "12px", fontWeight: 600,
                      letterSpacing: ".12em", textTransform: "uppercase",
                      color: "var(--white-60)",
                      borderBottom: "1px solid rgba(255,255,255,0.06)",
                    }}>
                    Sign In
                  </Link>
                  <Link to="/register" onClick={() => setOpen(false)}
                    className="flex items-center gap-3 px-2 py-3"
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: "12px", fontWeight: 700,
                      letterSpacing: ".12em", textTransform: "uppercase",
                      color: "var(--gold)",
                      borderBottom: "1px solid rgba(255,255,255,0.06)",
                    }}>
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

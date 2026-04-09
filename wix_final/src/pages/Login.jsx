// src/pages/Login.jsx
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Mail, Lock, LogIn, AlertCircle, Shirt } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login }          = useAuth();
  const navigate           = useNavigate();
  const location           = useLocation();
  const redirectTo         = location.state?.from?.pathname || "/";

  const [email, setEmail]     = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) { setError("Please fill in all fields."); return; }

    try {
      setError("");
      setLoading(true);
      await login(email, password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(firebaseErrorMessage(err.code));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      {/* Background layers (reuses the app's dark bg) */}
      <div className="auth-card animate-fade-up">

        {/* ── Brand mark ── */}
        <div className="auth-brand">
          <Shirt className="w-5 h-5" style={{ color: "var(--gold)" }} />
          <span className="auth-brand-name">Digital Wardrobe</span>
        </div>

        {/* ── Heading ── */}
        <h1 className="auth-heading">Welcome back</h1>
        <p className="auth-sub">Sign in to access your wardrobe</p>

        {/* ── Error banner ── */}
        {error && (
          <div className="auth-error animate-fade-in">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* ── Form ── */}
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-field">
            <label className="auth-label">Email address</label>
            <div className="auth-input-wrap">
              <Mail className="auth-input-icon" />
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="auth-input"
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label className="auth-label">Password</label>
            <div className="auth-input-wrap">
              <Lock className="auth-input-icon" />
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="auth-input"
                autoComplete="current-password"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="auth-btn-primary"
          >
            {loading ? (
              <span className="auth-spinner" />
            ) : (
              <><LogIn className="w-4 h-4" /> Sign In</>
            )}
          </button>
        </form>

        {/* ── Footer link ── */}
        <p className="auth-footer-text">
          Don't have an account?{" "}
          <Link to="/register" className="auth-link">Create one</Link>
        </p>
      </div>
    </div>
  );
}

/* Map Firebase error codes → human-readable messages */
function firebaseErrorMessage(code) {
  const map = {
    "auth/user-not-found":       "No account found with this email.",
    "auth/wrong-password":       "Incorrect password. Please try again.",
    "auth/invalid-credential":   "Invalid email or password.",
    "auth/invalid-email":        "Please enter a valid email address.",
    "auth/too-many-requests":    "Too many attempts. Please try again later.",
    "auth/user-disabled":        "This account has been disabled.",
    "auth/network-request-failed": "Network error. Check your connection.",
  };
  return map[code] ?? "Sign in failed. Please try again.";
}

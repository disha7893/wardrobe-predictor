import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  const location = useLocation();
  useEffect(() => { console.error("404:", location.pathname); }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center" style={{ background:"transparent" }}>
      <div className="text-center animate-scale-in px-8" style={{ maxWidth:"360px" }}>
        <div className="w-10 h-px mx-auto mb-10" style={{ background:"var(--gold)" }} />
        <div className="font-bold mb-4 leading-none"
          style={{
            fontFamily:"'Barlow Condensed',sans-serif", fontWeight:900,
            fontSize:"clamp(80px,14vw,140px)",
            color:"transparent",
            WebkitTextStroke:"2px var(--gold)",
            letterSpacing:"-0.04em", textTransform:"uppercase",
          }}>404</div>
        <p className="text-[14px] mb-8" style={{ color:"var(--white-60)", fontWeight:300 }}>
          This page doesn't exist in your wardrobe.
        </p>
        <Link to="/" className="btn-primary">
          Return Home <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}

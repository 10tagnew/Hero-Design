import { Link } from "wouter";

export default function NotFound() {
  return (
    <div
      className="min-h-screen w-full flex items-center justify-center px-5"
      style={{ backgroundColor: "#000", fontFamily: "'Inter', 'Arial', sans-serif" }}
    >
      <div className="max-w-md text-center">
        <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "#e07b2a", letterSpacing: "0.2em" }}>
          404
        </p>
        <h1
          className="uppercase mb-4"
          style={{
            fontFamily: "'Bebas Neue', 'Arial Black', sans-serif",
            fontSize: "clamp(40px, 8vw, 64px)",
            color: "#fff",
            fontWeight: 400,
            lineHeight: 0.95,
          }}
        >
          Page not found
        </h1>
        <p className="text-sm mb-8" style={{ color: "#9aa6bf", lineHeight: 1.6 }}>
          That page is not on this site. Return to the homepage or contact Tudor Collegiate Strategies.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link
            href="/"
            className="px-6 py-3 rounded-full font-bold text-white text-sm"
            style={{ backgroundColor: "#e07b2a" }}
          >
            Back to home
          </Link>
          <Link href="/contact" className="px-6 py-3 rounded-full font-bold text-white text-sm border-2 border-white">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}

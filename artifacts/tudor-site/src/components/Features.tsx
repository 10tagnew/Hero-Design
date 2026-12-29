import { Link } from "wouter";

const CARDS = [
  {
    label: "Total Recruiting Solution",
    headline: "A 12 month master\nrecruiting plan.",
    href: "/total-recruiting-solution",
    image: "/images/hero-bg-3.avif",
    imagePosition: "center 30%",
  },
  {
    label: "On-Campus Workshops",
    headline: "Two or three days\nwith your staff.",
    href: "/on-site-campus-workshops",
    image: "/images/hero-bg.avif",
    imagePosition: "center 20%",
  },
  {
    label: "Tudor University",
    headline: "Certified college\nrecruiting training.",
    href: "/tudor-university",
    image: "/images/hero-bg-6.avif",
    imagePosition: "center 30%",
  },
];

export function Features() {
  return (
    <section
      className="pt-20 pb-20"
      style={{ backgroundColor: "#000", fontFamily: "'Inter', 'Arial', sans-serif" }}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-10">
        <div className="mb-10 lg:mb-14 max-w-[820px]">
          <p
            className="text-xs font-bold uppercase tracking-widest mb-4"
            style={{ color: "#e07b2a", letterSpacing: "0.2em" }}
          >
            Since 2005
          </p>
          <h2
            style={{
              fontFamily: "'Bebas Neue', 'Arial Black', sans-serif",
              fontSize: "clamp(48px, 8vw, 96px)",
              lineHeight: 0.9,
              color: "#fff",
              fontWeight: 400,
            }}
          >
            We’ve helped coaches win.
          </h2>
          <p className="mt-6 text-base sm:text-lg" style={{ color: "#d3dae8", lineHeight: 1.7 }}>
            We custom design a strategic, systemized, research-based approach for programs around the country so they can communicate with their prospects more effectively. Since 2005, we’ve helped coaches win.
          </p>
          <p className="mt-4 text-base sm:text-lg" style={{ color: "#d3dae8", lineHeight: 1.7 }}>
            Will you let us join your team to maximize your recruiting results?
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {CARDS.map((card) => (
            <Link
              key={card.label}
              href={card.href}
              className="relative overflow-hidden rounded-2xl flex"
              style={{ backgroundColor: "#141414", minHeight: 300, border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="flex-1 min-w-0 p-6 sm:p-7 flex flex-col justify-center">
                <p
                  className="mb-4"
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "#e07b2a",
                  }}
                >
                  {card.label}
                </p>
                <p
                  style={{
                    fontFamily: "'Bebas Neue', 'Arial Black', sans-serif",
                    fontSize: 24,
                    lineHeight: 1.15,
                    color: "#fff",
                    fontWeight: 400,
                    letterSpacing: "0.02em",
                    textTransform: "uppercase",
                    whiteSpace: "pre-line",
                  }}
                >
                  {card.headline}
                </p>
              </div>
              <div className="relative w-[36%] shrink-0">
                <img
                  src={card.image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ objectPosition: card.imagePosition }}
                />
              </div>
            </Link>
          ))}
        </div>

        <div
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-14"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: 32,
          }}
        >
          <p style={{ color: "#7a8399", fontSize: 14, maxWidth: 640, lineHeight: 1.6 }}>
            Today we’re secretly working side-by-side with more than 200 college athletic directors and over 500 individual programs and coaching staffs.
          </p>
          <Link
            href="/contact"
            style={{
              backgroundColor: "#e07b2a",
              color: "#fff",
              fontWeight: 700,
              fontSize: 13,
              padding: "12px 28px",
              borderRadius: 99,
              textDecoration: "none",
              letterSpacing: "0.02em",
            }}
          >
            Let’s Talk »
          </Link>
        </div>
      </div>
    </section>
  );
}

const ISSUES = [
  {
    tag: "DEC",
    num: "29",
    title: "15 Questions You Should Ask Yourself (and Your Staff) Heading Into the New Year",
    href: "https://dantudor.substack.com/p/15-questions-you-should-ask-yourself",
    meta: "Honey Badger Recruiting",
  },
  {
    tag: "DEC",
    num: "29",
    title: "What Should You Quit Doing as a Recruiter?",
    href: "https://dantudor.substack.com/p/what-should-you-quit-doing-as-a-recruiter",
    meta: "Honey Badger Recruiting",
  },
  {
    tag: "DEC",
    num: "10",
    title: "Why YOU Have to Guide Your Prospect",
    href: "https://dantudor.substack.com/p/why-you-have-to-guide-your-prospect",
    meta: "Honey Badger Recruiting",
  },
  {
    tag: "DEC",
    num: "08",
    title: "This Is How I Get 10x More Emails Done",
    href: "https://dantudor.substack.com/p/this-is-how-i-get-10x-more-emails",
    meta: "Honey Badger Recruiting",
  },
];

export function Highlights() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: "#0d1424", fontFamily: "'Inter', 'Arial', sans-serif" }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('/images/hero-bg.avif')",
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(13,20,36,0.97) 0%, rgba(13,20,36,0.9) 35%, rgba(13,20,36,0.55) 65%, rgba(13,20,36,0.25) 100%)",
        }}
      />

      <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8 md:px-10 py-20 sm:py-28">
        <div
          className="bg-white rounded-2xl p-7 sm:p-9"
          style={{ maxWidth: 560, boxShadow: "0 30px 70px rgba(0,0,0,0.4)" }}
        >
          <div className="flex items-start justify-between gap-4 mb-2">
            <h3
              style={{
                fontFamily: "'Bebas Neue', 'Arial Black', sans-serif",
                fontSize: 30,
                lineHeight: 1.05,
                color: "#1a2744",
                fontWeight: 400,
              }}
            >
              Honey Badger
              <br />
              Recruiting
            </h3>
            <a
              href="https://dantudor.substack.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View all Honey Badger issues"
              className="shrink-0 flex items-center justify-center rounded-full transition-transform hover:scale-105"
              style={{ width: 48, height: 48, backgroundColor: "#e07b2a" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M6 18L18 6M18 6H8M18 6V16" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
          <p className="text-sm mb-6" style={{ color: "#6b7280", lineHeight: 1.6 }}>
            Our advanced repository of ferocious and insightful strategies from the America's college recruiting coordinator Dan Tudor and the staff at Tudor Collegiate Strategies, designed to give serious coaches an unfair advantage against their competition.
          </p>

          <div className="grid grid-cols-1 gap-y-5">
            {ISSUES.map((issue) => (
              <a key={issue.title} href={issue.href} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3">
                <div
                  className="shrink-0 flex flex-col items-center justify-center rounded-lg"
                  style={{ width: 48, height: 48, backgroundColor: "#111827" }}
                >
                  <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.08em", color: "#e07b2a" }}>
                    {issue.tag}
                  </span>
                  <span style={{ fontSize: 15, fontWeight: 700, color: "#fff", lineHeight: 1.1 }}>
                    {issue.num}
                  </span>
                </div>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 600, color: "#1a2744", lineHeight: 1.35 }}>
                    {issue.title}
                  </p>
                  <p style={{ fontSize: 12, color: "#8b93a7", marginTop: 2 }}>{issue.meta}</p>
                </div>
              </a>
            ))}
          </div>

          <a
            href="https://dantudor.substack.com/archive"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-7 text-sm font-semibold"
            style={{ color: "#e07b2a" }}
          >
            View all issues →
          </a>
        </div>
      </div>
    </section>
  );
}

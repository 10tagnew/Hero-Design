import { Link } from "wouter";
import { CONTACT, LINKS } from "@/content/links";

const COLUMNS = [
  {
    heading: "Recruiting",
    links: [
      { label: "Total Recruiting Solution", href: "/total-recruiting-solution" },
      { label: "On-Campus Workshops", href: "/on-site-campus-workshops" },
      { label: "Scorecard", href: "/scorecard" },
      { label: "Recruiting Websites", href: "/recruiting-websites" },
      { label: "Testimonials", href: "/case-studies" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Blog", href: "/articles" },
      { label: "Honey Badger", href: LINKS.honeyBadger },
      { label: "Podcast", href: "/podcast" },
      { label: "Shop", href: "/shop" },
      { label: "Tudor University", href: "/tudor-university" },
    ],
  },
  {
    heading: "Admissions",
    links: [
      { label: "Admissions", href: "/admissions" },
      { label: "Who We Are", href: "/admissions/who-we-are" },
      { label: "Training Workshops", href: "/admissions/workshops" },
      { label: "Enrollment Communications", href: "/admissions/enrollment-communications" },
      { label: "Communication Audits", href: "/admissions/communication-audits" },
      { label: "Campus Visit Audits", href: "/admissions/campus-visit-audits" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Media/Press", href: "/media" },
      { label: "Contact Us", href: "/contact" },
      { label: "Busy Coach", href: LINKS.busyCoach },
    ],
  },
];

function FooterLink({ href, label }: { href: string; label: string }) {
  const className = "text-sm transition-colors hover:text-white";
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className} style={{ color: "#6b7a9a" }}>
        {label}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} style={{ color: "#6b7a9a" }}>
      {label}
    </a>
  );
}

export function Footer() {
  return (
    <footer style={{ backgroundColor: "#080c16", fontFamily: "'Inter', 'Arial', sans-serif" }}>
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-10 pt-16 pb-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-6 mb-12">
          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <p className="mb-4 text-sm font-bold" style={{ color: "#fff" }}>
                {col.heading}
              </p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <FooterLink href={link.href} label={link.label} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 24 }}
        >
          <div>
            <p className="text-sm font-semibold mb-2" style={{ color: "#fff" }}>
              {CONTACT.org}
            </p>
            <p className="text-sm" style={{ color: "#6b7a9a", lineHeight: 1.6 }}>
              {CONTACT.street}
              <br />
              {CONTACT.suite}
              <br />
              {CONTACT.city}
              <br />
              <a href={CONTACT.phoneHref} style={{ color: "#9aa6bf" }}>
                {CONTACT.phone}
              </a>
              {" · "}
              <a href={`mailto:${CONTACT.danEmail}`} style={{ color: "#9aa6bf" }}>
                {CONTACT.danEmail}
              </a>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex items-center justify-center rounded-full transition-colors hover:bg-white/10"
              style={{ width: 36, height: 36, border: "1px solid rgba(255,255,255,0.15)" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#9aa6bf">
                <path d="M13.5 22v-8.4h2.8l.4-3.3h-3.2V8.2c0-.95.27-1.6 1.63-1.6h1.74V3.6C15.87 3.5 15 3.4 13.98 3.4c-2.4 0-4.05 1.47-4.05 4.16v2.75H7.1v3.3h2.83V22h3.57z" />
              </svg>
            </a>
            <a
              href={LINKS.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="flex items-center justify-center rounded-full transition-colors hover:bg-white/10"
              style={{ width: 36, height: 36, border: "1px solid rgba(255,255,255,0.15)" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#9aa6bf">
                <path d="M18.9 2H22l-7.6 8.7L23.3 22h-7.1l-5.6-6.9L4.2 22H1l8.2-9.3L.7 2h7.3l5 6.3L18.9 2z" />
              </svg>
            </a>
          </div>
        </div>

        <div
          className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-5"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 20 }}
        >
          <span style={{ fontSize: 13, color: "#4a5570" }}>© 2026 Tudor Collegiate Strategies</span>
          <Link href="/contact" style={{ fontSize: 13, color: "#4a5570" }}>
            Contact Us
          </Link>
        </div>
      </div>
    </footer>
  );
}

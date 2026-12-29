import type { ReactNode } from "react";
import { Nav } from "@/components/Nav";

type NavLink = { label: string; href: string };

export function PageHero({
  eyebrow,
  title,
  accent,
  body,
  image = "/images/hero-bg-5.avif",
  links,
  audienceSwitch,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  body?: string;
  image?: string;
  links?: NavLink[];
  audienceSwitch?: NavLink;
  children?: ReactNode;
}) {
  return (
    <section
      className="relative w-full flex flex-col"
      style={{
        minHeight: "62svh",
        backgroundImage: `url('${image}')`,
        backgroundSize: "cover",
        backgroundPosition: "center 30%",
        fontFamily: "'Inter', 'Arial', sans-serif",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.45) 30%, rgba(0,0,0,0.8) 75%, #000 100%)",
        }}
      />
      <Nav links={links} audienceSwitch={audienceSwitch} />
      <div className="relative z-10 flex-1 flex flex-col justify-end px-5 sm:px-8 md:px-10 pt-28 md:pt-40 pb-14 sm:pb-16">
        <div className="max-w-[860px]">
          <p
            className="text-xs sm:text-sm font-bold uppercase tracking-widest mb-4"
            style={{ color: "#e07b2a", letterSpacing: "0.2em" }}
          >
            {eyebrow}
          </p>
          <h1
            className="uppercase mb-5 sm:mb-6"
            style={{
              fontFamily: "'Bebas Neue', 'Arial Black', sans-serif",
              fontSize: "clamp(40px, 8vw, 96px)",
              lineHeight: 0.9,
              color: "#fff",
              fontWeight: 400,
              letterSpacing: "0.01em",
            }}
          >
            {title}
            {accent ? (
              <>
                <br />
                <span style={{ color: "#e07b2a" }}>{accent}</span>
              </>
            ) : null}
          </h1>
          {body ? (
            <p className="text-sm sm:text-lg" style={{ color: "#d3dae8", maxWidth: 680, lineHeight: 1.6 }}>
              {body}
            </p>
          ) : null}
          {children}
        </div>
      </div>
    </section>
  );
}

export function Section({
  children,
  tone = "black",
  id,
}: {
  children: ReactNode;
  tone?: "black" | "navy" | "light";
  id?: string;
}) {
  const backgroundColor = tone === "navy" ? "#0a101e" : tone === "light" ? "#f4f6f8" : "#000";
  return (
    <section id={id} className="w-full" style={{ backgroundColor, fontFamily: "'Inter', 'Arial', sans-serif" }}>
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8 md:px-10 py-14 sm:py-20">{children}</div>
    </section>
  );
}

export function Prose({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div
      className="space-y-5 text-base sm:text-lg"
      style={{ color: light ? "#465166" : "#d3dae8", lineHeight: 1.75 }}
    >
      {children}
    </div>
  );
}

export function OrangeButton({ href, children, external = false }: { href: string; children: ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="inline-flex items-center gap-2 px-7 py-4 font-bold text-white text-sm rounded-full transition-opacity hover:opacity-90"
      style={{ backgroundColor: "#e07b2a" }}
    >
      {children}
    </a>
  );
}

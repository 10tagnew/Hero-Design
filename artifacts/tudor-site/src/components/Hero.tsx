import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Nav } from "@/components/Nav";

const TEXT_SHADOW = "0 2px 24px rgba(0,0,0,0.55), 0 1px 3px rgba(0,0,0,0.6)";

// iPad Mini portrait is 744px, so this query keeps every iPad on the widescreen cut.
const DESKTOP_HERO_QUERY = "(min-width: 744px)";

type HeroVideoVariant = "desktop" | "mobile";

const HERO_VIDEOS: Record<
  HeroVideoVariant,
  { src: string; poster: string; objectPosition: string }
> = {
  desktop: {
    src: "/images/tcs-hero-desktop.mp4",
    poster: "/images/tcs-hero-desktop-poster.jpg",
    // Portrait iPads crop the 16:9 sides heavily. Keep the crop centered so
    // speakers who sit left or right of frame still keep their faces visible.
    objectPosition: "center 30%",
  },
  mobile: {
    src: "/images/tcs-hero-mobile.mp4",
    poster: "/images/tcs-hero-mobile-poster.jpg",
    // 9:16 already frames the speaker; bias up so the face stays clear of
    // the headline block on shorter phones.
    objectPosition: "center 22%",
  },
};

function getHeroVideoVariant(): HeroVideoVariant | null {
  if (typeof window === "undefined") return null;
  return window.matchMedia(DESKTOP_HERO_QUERY).matches ? "desktop" : "mobile";
}

function useHeroVideoVariant(): HeroVideoVariant | null {
  const [variant, setVariant] = useState<HeroVideoVariant | null>(
    getHeroVideoVariant,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_HERO_QUERY);
    const syncVariant = () => {
      setVariant(mediaQuery.matches ? "desktop" : "mobile");
    };

    syncVariant();
    mediaQuery.addEventListener("change", syncVariant);
    return () => mediaQuery.removeEventListener("change", syncVariant);
  }, []);

  return variant;
}

export function Hero() {
  const variant = useHeroVideoVariant();
  const video = variant ? HERO_VIDEOS[variant] : null;

  return (
    <section
      className="relative w-full flex flex-col min-h-[100svh] lg:min-h-[clamp(560px,56.25vw,100svh)]"
      style={{ fontFamily: "'Inter', 'Arial', sans-serif" }}
    >
      {/* Video background. Only the active variant is mounted so phones never
          download the desktop file and desktop/iPads never download the mobile
          file. Safari/iOS does not reliably honor <source media>. */}
      {video && variant ? (
        <video
          key={variant}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={video.poster}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: video.objectPosition }}
        >
          <source src={video.src} type="video/mp4" />
        </video>
      ) : null}
      {/* Darkening overlay. Light at the top (the header is transparent now),
          fading to black at the bottom to match the Features section below so
          the two sections blend with no visible seam. */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.18) 22%, rgba(0,0,0,0.7) 65%, #000 100%)",
        }}
      />

      {/* Extra shade behind the text block so white lettering holds up on light
          video frames: from the left on desktop, from the bottom on mobile.
          The right side of the video stays clear. */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(to right, rgba(0,0,0,0.55), rgba(0,0,0,0.25) 45%, transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="lg:hidden absolute inset-x-0 bottom-0 h-[75%] pointer-events-none"
        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.55), rgba(0,0,0,0.25) 55%, transparent)" }}
      />

      <Nav />

      {/* Hero content */}
      <div className="relative z-10 flex-1 flex flex-col justify-end px-5 sm:px-8 md:px-10 pt-28 md:pt-36 pb-14 sm:pb-16">
        <div className="max-w-[720px]">
          {/* Headline */}
          <h1
            className="uppercase mb-5 sm:mb-6 text-[clamp(44px,9vw,120px)] [@media(max-height:800px)]:text-[clamp(40px,min(9vw,13svh),96px)]"
            style={{
              fontFamily: "'Bebas Neue', 'Arial Black', sans-serif",
              lineHeight: 0.87,
              letterSpacing: "0.01em",
              fontWeight: 400,
              textShadow: TEXT_SHADOW,
            }}
          >
            <span className="block text-white">OUT</span>
            <span className="block text-white">RECRUIT</span>
            <span className="block" style={{ color: "#e07b2a" }}>EVERYBODY</span>
          </h1>

          {/* Subtext */}
          <p
            className="leading-relaxed mb-8 sm:mb-10 text-sm sm:text-base"
            style={{ color: "#d3dae8", maxWidth: 460, lineHeight: 1.65, textShadow: TEXT_SHADOW }}
          >
            Coaches work with us for one reason: land their dream recruiting classes year after year. It's possible through our coaching, our recruit messaging, and our recruiting websites.
          </p>

          {/* CTA buttons */}
          <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
            <Link
              href="/total-recruiting-solution"
              className="flex items-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 font-bold text-white text-sm rounded-full transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#e07b2a" }}
            >
              Total Recruiting Solution »
            </Link>
            <Link
              href="/contact"
              className="flex items-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 font-bold text-white text-sm rounded-full border-2 border-white transition-all hover:bg-white hover:text-gray-900"
            >
              Contact Us »
            </Link>
          </div>
        </div>
      </div>

    </section>
  );
}

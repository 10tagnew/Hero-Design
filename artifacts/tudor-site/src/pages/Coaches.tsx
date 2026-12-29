import { Link } from "wouter";
import { Hero } from "@/components/Hero";
import { RecruitingWebsites } from "@/components/RecruitingWebsites";
import { Features } from "@/components/Features";
import { Highlights } from "@/components/Highlights";
import { QuickLinks } from "@/components/QuickLinks";
import { Newsletter } from "@/components/Newsletter";
import { Podcast } from "@/components/Podcast";
import { Footer } from "@/components/Footer";
import { LINKS } from "@/content/links";
import { usePageTitle } from "@/hooks/usePageTitle";

const POSTS = [
  {
    title: "How to Restart When Your Day Falls Apart",
    href: "https://dantudor.com/how-to-restart-when-your-day-falls-apart/",
    excerpt:
      "by Mandy Green, Busy Coach. If you have been following me long enough, hopefully I have convinced you to start each day with a plan of attack.",
  },
  {
    title: "2 Simple Tips to Increase Your Office Productivity (Without Working More)",
    href: "https://dantudor.com/2-simple-tips-to-increase-your-office-productivity-without-working-more/",
    excerpt:
      "by Mandy Green, Busy Coach. Hey Coach—Ever get to the end of a long day and wonder, What did I even get done?",
  },
  {
    title: "Boost Your Coaching Productivity: Declutter Your Computer Files",
    href: "https://dantudor.com/boost-your-coaching-productivity-declutter-your-computer-files/",
    excerpt:
      "by Mandy Green, Busy Coach. At a recent coaches convention, a coach asked me something that hit home: “How can I stop wasting time digging through my cluttered computer?”",
  },
];

export default function Coaches() {
  usePageTitle("Tudor Collegiate Strategies | Where college coaches come to dominate their recruiting competition.");

  return (
    <>
      <Hero />
      <Features />

      <section className="w-full" style={{ backgroundColor: "#0a101e", fontFamily: "'Inter', 'Arial', sans-serif" }}>
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8 md:px-10 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "#e07b2a", letterSpacing: "0.2em" }}>
              Welcome to the Home of Advanced Recruiting Strategies
            </p>
            <h2
              className="uppercase mb-5"
              style={{
                fontFamily: "'Bebas Neue', 'Arial Black', sans-serif",
                fontSize: "clamp(36px, 5vw, 56px)",
                lineHeight: 0.95,
                color: "#fff",
                fontWeight: 400,
              }}
            >
              Dan Tudor leads the work.
            </h2>
            <p className="text-base sm:text-lg mb-4" style={{ color: "#d3dae8", lineHeight: 1.7 }}>
              Dan Tudor, nationally recognized recruiting strategy expert, author and speaker, leads our efforts in teaming-up with college coaches and athletic departments across the country to implement smarter, more effective recruiting techniques and messaging plans.
            </p>
            <p className="text-base sm:text-lg mb-8" style={{ color: "#d3dae8", lineHeight: 1.7 }}>
              Why does it work so well? Watch the video, or contact us, to learn more.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/tudor-university"
                className="inline-flex px-6 py-3.5 rounded-full font-bold text-white text-sm"
                style={{ backgroundColor: "#e07b2a" }}
              >
                Learn More »
              </Link>
              <Link
                href="/contact"
                className="inline-flex px-6 py-3.5 rounded-full font-bold text-white text-sm border-2 border-white"
              >
                Contact Us »
              </Link>
            </div>
          </div>
          <video
            className="w-full rounded-2xl"
            controls
            preload="metadata"
            poster="https://dantudor.com/wp-content/uploads/2019/01/Screen-Shot-2019-01-17-at-7.23.51-PM.png"
          >
            <source src={LINKS.homeVideo} type="video/mp4" />
          </video>
        </div>
      </section>

      <RecruitingWebsites />

      <section className="w-full" style={{ backgroundColor: "#000", fontFamily: "'Inter', 'Arial', sans-serif" }}>
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8 md:px-10 py-16 sm:py-20">
          <h2
            className="uppercase mb-8"
            style={{
              fontFamily: "'Bebas Neue', 'Arial Black', sans-serif",
              fontSize: "clamp(36px, 5vw, 56px)",
              color: "#fff",
              fontWeight: 400,
            }}
          >
            Recent Posts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {POSTS.map((post) => (
              <a
                key={post.title}
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl p-6"
                style={{ backgroundColor: "#141414", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <p className="text-lg font-semibold mb-3" style={{ color: "#fff", lineHeight: 1.35 }}>
                  {post.title}
                </p>
                <p className="text-sm mb-4" style={{ color: "#9aa6bf", lineHeight: 1.6 }}>
                  {post.excerpt}
                </p>
                <span className="text-sm font-semibold" style={{ color: "#e07b2a" }}>
                  Continue Reading →
                </span>
              </a>
            ))}
          </div>
          <a
            href={LINKS.blog}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 text-sm font-semibold"
            style={{ color: "#e07b2a" }}
          >
            Visit the recruiting blog →
          </a>
        </div>
      </section>

      <Highlights />
      <QuickLinks />
      <Newsletter />
      <Podcast />
      <Footer />
    </>
  );
}

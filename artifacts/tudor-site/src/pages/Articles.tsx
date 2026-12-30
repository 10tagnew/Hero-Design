import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { LINKS } from "@/content/links";
import { usePageTitle } from "@/hooks/usePageTitle";

const POSTS = [
  {
    category: "Organization",
    title: "How to Restart When Your Day Falls Apart",
    excerpt:
      "by Mandy Green, Busy Coach. If you have been following me long enough, hopefully I have convinced you to start each day with a plan of attack. Every now and then, you may have a day where things started out well but for whatever reason, you stopped doing what you were supposed to be doing.",
    date: "August 26, 2025",
    href: "https://dantudor.com/how-to-restart-when-your-day-falls-apart/",
    image: "/images/hero-bg-1.avif",
  },
  {
    category: "Planning, Time Management",
    title: "2 Simple Tips to Increase Your Office Productivity (Without Working More)",
    excerpt:
      "by Mandy Green, Busy Coach. Hey Coach—Ever get to the end of a long day and wonder, What did I even get done? You were busy. You answered emails, took calls, handled some player stuff, bounced between a few different projects… but it didn’t move the needle.",
    date: "August 18, 2025",
    href: "https://dantudor.com/2-simple-tips-to-increase-your-office-productivity-without-working-more/",
    image: "/images/hero-bg-4.avif",
  },
  {
    category: "Coaching Life, Time Management",
    title: "Boost Your Coaching Productivity: Declutter Your Computer Files",
    excerpt:
      "by Mandy Green, Busy Coach. At a recent coaches convention, a coach asked me something that hit home: “How can I stop wasting time digging through my cluttered computer?”",
    date: "July 28, 2025",
    href: "https://dantudor.com/boost-your-coaching-productivity-declutter-your-computer-files/",
    image: "/images/coaches.png",
  },
  {
    category: "Financial Strategy",
    title: "How Late Is ‘Too Late’ for Coaches to Start a Financial Plan?",
    excerpt:
      "In the demanding high-stakes world of college athletics, coaches and Athletic Directors often find themselves laser-focused on the daily grind of recruiting, developing game strategies, and running their team or department. But what about their own personal playbook for financial security as …",
    date: "July 21, 2025",
    href: "https://dantudor.com/how-late-is-too-late-for-coaches-to-start-a-financial-plan/",
    image: "/images/hero-bg-6.avif",
  },
  {
    category: "Coaching Life, Creative Approaches, Psychology",
    title: "My #1 Commitment Hack For Staying Committed To Big Goals",
    excerpt:
      "by Mandy Green, Busy Coach. We all want to accomplish BIG goals and take the consistent actions necessary to achieve them. But even the most disciplined coaches will agree, this is one of the hardest things to actually do.",
    date: "July 20, 2025",
    href: "https://dantudor.com/my-1-commitment-hack-for-staying-committed-to-big-goals/",
    image: "/images/hero-bg-3.avif",
  },
];

export default function Articles() {
  usePageTitle("Recruiting Blog | Tudor Collegiate Strategies");

  return (
    <div style={{ fontFamily: "'Inter', 'Arial', sans-serif" }}>
      <PageHero
        eyebrow="The Blog"
        title="Recruiting"
        accent="Blog."
        body="Read recruiting research, training, and strategy articles from Tudor Collegiate Strategies. The full archive lives on dantudor.com."
        image="/images/hero-bg-2.avif"
      />

      <section className="w-full" style={{ backgroundColor: "#000" }}>
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-10 py-16 sm:py-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {POSTS.map((article) => (
              <a
                key={article.title}
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-2xl flex flex-col"
                style={{ backgroundColor: "#141414", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <div className="relative w-full overflow-hidden" style={{ aspectRatio: "16 / 10" }}>
                  <img
                    src={article.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <p className="mb-3" style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#e07b2a" }}>
                    {article.category}
                  </p>
                  <p className="mb-3" style={{ fontFamily: "'Bebas Neue', 'Arial Black', sans-serif", fontSize: 24, lineHeight: 1.15, color: "#fff", fontWeight: 400 }}>
                    {article.title}
                  </p>
                  <p className="text-sm mb-5" style={{ color: "#9aa6bf", lineHeight: 1.6 }}>
                    {article.excerpt}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                    <span className="text-xs" style={{ color: "#6b7a9a" }}>{article.date}</span>
                    <span className="text-sm font-semibold" style={{ color: "#e07b2a" }}>Continue Reading →</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
          <a
            href={LINKS.blog}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex mt-10 px-7 py-4 rounded-full font-bold text-white text-sm"
            style={{ backgroundColor: "#e07b2a" }}
          >
            Open the full recruiting blog »
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}

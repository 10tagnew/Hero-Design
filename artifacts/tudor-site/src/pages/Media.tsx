import { Footer } from "@/components/Footer";
import { PageHero, Section } from "@/components/PageHero";
import { usePageTitle } from "@/hooks/usePageTitle";

const ITEMS = [
  {
    title: "“An Unlikely Player in the Recruiting World” – The Washington Post",
    href: "http://www.washingtonpost.com/wp-dyn/content/article/2009/08/04/AR2009080402104.html",
    body: "Dan Tudor says he has found a successful, unique niche in a crowded recruiting world where coaches already have abundant information at their fingertips. Tudor’s company, Selling for Coaches, preaches a mantra of more salesmanship, less coachspeak to “everyone from BCS football coaching staffs to NAIA schools with six sports, and everything in between”…",
  },
  {
    title: "“Creating an Original Approach to Recruiting Prospects” – World News (Video)",
    href: "http://wn.com/Creating_an_Original_Approach_to_Recruiting_Prospects",
    body: "Dan Tudor speaks to the Women’s Basketball Coaches Convention about orginality in recruiting approaches, and why the traditional methods of approaching prospects is now being second-guessed by coaches.",
  },
  {
    title: "Technology Changing the Face of Recruiting – Rivals.com",
    href: "http://collegefootball.rivals.com/content.asp?CID=952774",
    body: "Dan Tudor is president of Selling for Coaches, a consulting business for recruiting. He worked in corporate sales and management before venturing into college sports recruiting, and he has consulted coaches, parents and athletes in recruiting for more than a decade. Before the NCAA ruling, he had urged coaches to use Twitter to build a rapport with recruits and fans. Now, using Twitter is a must for coaches, he says.",
  },
  {
    title: "NCAA Keeping Watchful Eye on Twitter – Washington Post",
    href: "http://www.washingtonpost.com/wp-dyn/content/article/2009/07/04/AR2009070402240.html",
    body: "“Coaches who have been reluctant to use [social media] are realizing they have to use it — twittering, writing a blog and Facebook,” said Dan Tudor, whose California-based business, Selling for Coaches, trains coaches in how to recruit athletes. “In the past year, there has been a realization that this stuff is here to stay. Once you hear that program X is using it, then you’ve got to use it because they’re using it.”",
  },
];

export default function Media() {
  usePageTitle("Media/Press | Tudor Collegiate Strategies");

  return (
    <div style={{ fontFamily: "'Inter', 'Arial', sans-serif" }}>
      <PageHero eyebrow="Media/Press" title="Featured" accent="coverage." image="/images/hero-bg-4.avif" />
      <Section>
        <div className="space-y-6">
          {ITEMS.map((item) => (
            <article key={item.title} className="rounded-2xl p-6" style={{ backgroundColor: "#141414" }}>
              <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-lg font-semibold" style={{ color: "#e07b2a" }}>
                {item.title}
              </a>
              <p className="mt-3 text-base" style={{ color: "#d3dae8", lineHeight: 1.7 }}>{item.body}</p>
            </article>
          ))}
        </div>
      </Section>
      <Footer />
    </div>
  );
}

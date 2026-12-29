import { Link } from "wouter";
import { Footer } from "@/components/Footer";
import { OrangeButton, PageHero, Prose, Section } from "@/components/PageHero";
import { usePageTitle } from "@/hooks/usePageTitle";

export const ADMISSIONS_NAV = [
  { label: "Who We Are", href: "/admissions/who-we-are" },
  { label: "Workshops", href: "/admissions/workshops" },
  { label: "Enrollment Communications", href: "/admissions/enrollment-communications" },
  { label: "Communication Audits", href: "/admissions/communication-audits" },
  { label: "Campus Visit Audits", href: "/admissions/campus-visit-audits" },
  { label: "Contact", href: "/contact" },
  { label: "Coaches", href: "/coaches" },
];

const SERVICES = [
  {
    title: "Admissions Training Workshops",
    href: "/admissions/workshops",
    body: "Since 2014 we’ve delivered almost 300 workshops. Instead of sending a few people to a conference, bring us to campus so that everyone can benefit.",
  },
  {
    title: "Enrollment Communications",
    href: "/admissions/enrollment-communications",
    body: "Yearlong, research-based monthly email campaigns that target high school seniors at all stages, plus their parents, along with inquiry, yield, melt, parent, underclassmen, and event communications.",
  },
  {
    title: "Communication Audits",
    href: "/admissions/communication-audits",
    body: "A detailed review of your enrollment communication plan, with feedback on language, tone, structure, content, format, and process.",
  },
  {
    title: "Campus Visit Audits",
    href: "/admissions/campus-visit-audits",
    body: "Help improving the in-person visit experience for prospective students and their families, including customer service and engagement.",
  },
];

export default function Admissions() {
  usePageTitle("Admissions at Tudor Collegiate Strategies");

  return (
    <div style={{ fontFamily: "'Inter', 'Arial', sans-serif" }}>
      <PageHero
        eyebrow="Admissions at Tudor Collegiate Strategies"
        title="Where Higher Education"
        accent="Comes For Advanced Training"
        body="Since 2014, we’ve been helping colleges and universities communicate more effectively with students and families."
        image="/images/admissions-hero.jpg"
        links={ADMISSIONS_NAV}
        audienceSwitch={{ label: "Coaches", href: "/coaches" }}
      />

      <Section>
        <Prose>
          <p>
            A recognized industry leader, we’ve helped thousands of college and university admissions and enrollment marketing professionals become better recruiters, communicators, writers, and managers through comprehensive training workshops and 1-on-1 mentoring.
          </p>
          <p>
            We’ve also helped numerous colleges and universities achieve and exceed their enrollment, marketing, and other departmental goals by creating personalized and engaging communication plans and campaigns that are more relational and less transactional.
          </p>
          <p>We’re all about people – students, parents, families, and yes, you.</p>
          <p>
            All of our strategies come from a research-based approach that consistently utilizes feedback and data from your target audience.
          </p>
          <p>We understand that effective communication requires listening, understanding, and empathy.</p>
          <p>
            Combine those things with authenticity, personalization, and relevance, and now you have a formula that can generate action and results!
          </p>
          <p>Together, that’s what we’ll do.</p>
        </Prose>
      </Section>

      <Section tone="navy">
        <h2 className="uppercase mb-8" style={{ fontFamily: "'Bebas Neue', 'Arial Black', sans-serif", fontSize: "clamp(32px, 5vw, 52px)", color: "#fff", fontWeight: 400 }}>
          Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SERVICES.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="rounded-2xl p-6"
              style={{ backgroundColor: "#141414", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <p className="text-xl font-semibold mb-3" style={{ color: "#fff" }}>{service.title}</p>
              <p className="text-sm" style={{ color: "#9aa6bf", lineHeight: 1.6 }}>{service.body}</p>
            </Link>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <OrangeButton href="/admissions/who-we-are">Who We Are »</OrangeButton>
          <OrangeButton href="/contact">Contact Us »</OrangeButton>
        </div>
      </Section>

      <Footer />
    </div>
  );
}

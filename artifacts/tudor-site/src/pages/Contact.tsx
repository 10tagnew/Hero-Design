import { Footer } from "@/components/Footer";
import { PageHero, Prose, Section } from "@/components/PageHero";
import { CONTACT, TEAM } from "@/content/links";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function Contact() {
  usePageTitle("Contact Us | Tudor Collegiate Strategies");

  return (
    <div style={{ fontFamily: "'Inter', 'Arial', sans-serif" }}>
      <PageHero
        eyebrow="Contact Us"
        title="Contact Tudor"
        accent="Collegiate Strategies."
        body="Contact Tudor Collegiate Strategies with any questions about our services or products. We’ll be happy to assist you."
        image="/images/hero-bg-1.avif"
      />
      <Section>
        <Prose>
          <p>
            {CONTACT.org}
            <br />
            {CONTACT.street}
            <br />
            {CONTACT.suite}
            <br />
            {CONTACT.city}
          </p>
          <p>
            Phone: <a href={CONTACT.phoneHref} style={{ color: "#e07b2a" }}>{CONTACT.phone}</a>
          </p>
        </Prose>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {TEAM.map((person) => (
            <div key={person.email} className="rounded-2xl p-6" style={{ backgroundColor: "#141414", border: "1px solid rgba(255,255,255,0.06)" }}>
              <p className="font-semibold mb-1" style={{ color: "#fff" }}>{person.name}</p>
              <p className="text-sm mb-3" style={{ color: "#9aa6bf" }}>{person.role}</p>
              <a href={`mailto:${person.email}`} className="text-sm font-semibold" style={{ color: "#e07b2a" }}>
                {person.email}
              </a>
            </div>
          ))}
        </div>
      </Section>
      <Footer />
    </div>
  );
}

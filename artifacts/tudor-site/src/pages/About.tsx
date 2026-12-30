import { Footer } from "@/components/Footer";
import { OrangeButton, PageHero, Prose, Section } from "@/components/PageHero";
import { CONTACT } from "@/content/links";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function About() {
  usePageTitle("About | Tudor Collegiate Strategies");

  return (
    <div style={{ fontFamily: "'Inter', 'Arial', sans-serif" }}>
      <PageHero
        eyebrow="About"
        title="Tudor Collegiate"
        accent="Strategies."
        body="Tudor Collegiate Strategies is the nation’s leading consulting service for college athletic departments and coaches."
        image="/images/hero-bg-4.avif"
      />
      <Section>
        <Prose>
          <p>
            Our focus is developing winning recruiting strategies for our clients, who range from some of the nation’s high profile athletic programs to small, private colleges.
          </p>
          <p>
            Dan Tudor, President and Founder of Tudor Collegiate Strategies and the popular “Selling for Coaches” training program for college recruiters, is a regular speaker at coaches conventions around the country and the author of “Selling for Coaches: Advanced Recruiting Training for College Coaches” and “What They Didn’t Teach You About Recruiting”.
          </p>
          <p>
            To contact Dan Tudor, email him at{" "}
            <a href={`mailto:${CONTACT.danEmail}`} style={{ color: "#e07b2a" }}>{CONTACT.danEmail}</a> or call Tudor Collegiate Strategies at {CONTACT.phone}.
          </p>
        </Prose>
        <div className="mt-10 flex flex-wrap gap-3">
          <OrangeButton href="/media">Media/Press »</OrangeButton>
          <OrangeButton href="/case-studies">Testimonials »</OrangeButton>
        </div>
      </Section>
      <Footer />
    </div>
  );
}

import { Footer } from "@/components/Footer";
import { OrangeButton, PageHero, Prose, Section } from "@/components/PageHero";
import { LINKS } from "@/content/links";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function Scorecard() {
  usePageTitle("The College Recruiter Scorecard | Tudor Collegiate Strategies");

  return (
    <div style={{ fontFamily: "'Inter', 'Arial', sans-serif" }}>
      <PageHero
        eyebrow="Scorecard"
        title="The College Recruiter"
        accent="Scorecard."
        body="Take the Tudor Collegiate Strategies College Recruiter Scorecard to identify your strengths and weaknesses as a college recruiter."
        image="/images/hero-bg-6.avif"
      />
      <Section>
        <Prose>
          <p>
            Are your recruiting skills up to par? This College Recruiter Scorecard will highlight your strengths and areas you might need to improve upon as a college recruiter based on 20+ years of research and experience helping college coaches become better recruiters. See how you stack up! Your evaluation is free, and only takes a few minutes to complete.
          </p>
        </Prose>
        <div className="mt-8">
          <OrangeButton href={LINKS.scorecard} external>
            Start The Scorecard »
          </OrangeButton>
        </div>
      </Section>
      <Footer />
    </div>
  );
}

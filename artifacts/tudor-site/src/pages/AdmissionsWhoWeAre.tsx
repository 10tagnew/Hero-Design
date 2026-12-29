import { Footer } from "@/components/Footer";
import { OrangeButton, PageHero, Prose, Section } from "@/components/PageHero";
import { ADMISSIONS_NAV } from "@/pages/Admissions";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function AdmissionsWhoWeAre() {
  usePageTitle("Who We Are | Admissions at Tudor Collegiate Strategies");

  return (
    <div style={{ fontFamily: "'Inter', 'Arial', sans-serif" }}>
      <PageHero
        eyebrow="Who We Are"
        title="Welcome."
        body="Hi there. If this is your first time here, welcome! And if you’ve been here before, welcome back."
        image="/images/admissions-hero.jpg"
        links={ADMISSIONS_NAV}
        audienceSwitch={{ label: "Coaches", href: "/coaches" }}
      />
      <Section>
        <Prose>
          <p>You might be wondering what Tudor Collegiate Strategies is, and how we help colleges and universities. Let’s talk about both.</p>
          <p>
            Since 2005, Tudor Collegiate Strategies (TCS) has been the recognized national leader in training college coaches at all levels how to recruit and communicate more effectively with prospective student-athletes and their parents. Our President and Founder, Dan Tudor is a nationally recognized recruiting strategy expert, author and speaker who leads a team of former college coaches and college administrators that team up with individual sport programs and athletic departments across the country.
          </p>
          <p>
            College admission, enrollment management, and marketing teams have requested our help for years, so in 2014, TCS launched the admissions and enrollment management division.
          </p>
          <p>
            As of January 2024, we’ve partnered with more than 150 different college and university admissions and enrollment marketing teams nationwide. We’ve helped grow the next generation of college and university admission counselors and leaders, increase productivity and efficiency, and we’ve helped numerous schools achieve and exceed both their enrollment goals, as well as other department objectives.
          </p>
          <p>Take a look around, then connect with us and we’ll start a conversation about how our team can help you achieve your goals.</p>
        </Prose>
        <div className="mt-8">
          <OrangeButton href="/contact">Connect With Us »</OrangeButton>
        </div>
      </Section>
      <Footer />
    </div>
  );
}

import { Footer } from "@/components/Footer";
import { OrangeButton, PageHero, Prose, Section } from "@/components/PageHero";
import { LINKS } from "@/content/links";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function TudorUniversity() {
  usePageTitle("Tudor University | Tudor Collegiate Strategies");

  return (
    <div style={{ fontFamily: "'Inter', 'Arial', sans-serif" }}>
      <PageHero
        eyebrow="Advanced Recruiting Training for Coaches"
        title="Tudor"
        accent="University."
        body="The #1 recruiting training source in college athletics"
        image="/images/hero-bg-5.avif"
      />
      <Section>
        <h2 className="uppercase mb-5" style={{ fontFamily: "'Bebas Neue', 'Arial Black', sans-serif", fontSize: "clamp(32px, 5vw, 48px)", color: "#fff", fontWeight: 400 }}>
          Welcome to Tudor University
        </h2>
        <Prose>
          <p>The national online training and education site for college coaches seeking to become a certified college recruiting expert.</p>
          <p>
            This series of courses, designed by nationally recognized recruiting expert Dan Tudor and his team of researchers and trainers at Tudor Collegiate Strategies, is designed to help college coaches at all levels dramatically improve their recruiting techniques, and become certified as being properly trained to recruit and communicate effectively with this generation of student-athlete.
          </p>
          <p>
            Enrollment in this ongoing series of courses ranges from just $14.95 month to month, as well as discounted annual and lifetime membership options.
          </p>
          <p>
            Tudor University has been designed to let you study, learn and complete the certification testing at your own pace. The coursework is comprised of several training levels, which the user will go through at their own pace.
          </p>
          <p>
            Learn the latest recruiting techniques from Tudor University's team of experts, as well as your fellow coaches. Coaches who enroll in, and complete, Tudor University will be able to utilize their newfound skills to become more successful college coaches and recruiters.
          </p>
          <p>
            Demonstrate their skills to their head coach, athletic director or to your next college coaching opportunity. We have designed our courses to show your administrators that you are taking every opportunity to become better at your core job as a recruiter and program builder. Coaches who complete each level will receive certification that they can list as their ongoing commitment to professional development on their resumes.
          </p>
          <p>
            Learn the strategies and approaches that are proven to work. There isn't any guesswork or theory here at Tudor University. We train from our proprietary research, focus group testing and 20+ years of working with college athletic departments to make their coaches the best at what they do. And, we'll do the same for you here on this advanced training platform.
          </p>
          <p>Take your recruiting, and your coaching career to the next level!</p>
        </Prose>
      </Section>
      <Section tone="navy">
        <h2 className="uppercase mb-5" style={{ fontFamily: "'Bebas Neue', 'Arial Black', sans-serif", fontSize: "clamp(32px, 5vw, 48px)", color: "#fff", fontWeight: 400 }}>
          Learn from the Experts
        </h2>
        <Prose>
          <p>
            Since 2005, nationally recognized recruiting expert Dan Tudor and his staff have trained college coaches and athletic departments in advanced recruiting techniques that work with this new generation of student-athlete prospects.
          </p>
          <p>
            Our online training courses at Tudor University will give coaches cutting-edge strategies to win their top recruits through better communication and marketing.
          </p>
          <p>
            The complete Tudor University advanced training modules for college coaches. Lifetime access for $249, yearly at $99, or monthly for $14.95.
          </p>
        </Prose>
        <div className="mt-8 flex flex-wrap gap-3">
          <OrangeButton href={LINKS.tudorUniversityBundle} external>Get Started Now »</OrangeButton>
          <OrangeButton href={LINKS.tudorUniversity} external>View All Courses »</OrangeButton>
        </div>
      </Section>
      <Footer />
    </div>
  );
}

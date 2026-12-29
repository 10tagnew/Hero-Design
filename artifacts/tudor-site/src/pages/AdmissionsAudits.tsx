import { Footer } from "@/components/Footer";
import { OrangeButton, PageHero, Prose, Section } from "@/components/PageHero";
import { ADMISSIONS_NAV } from "@/pages/Admissions";
import { usePageTitle } from "@/hooks/usePageTitle";

export function CommunicationAudits() {
  usePageTitle("Communication Audits | Tudor Collegiate Strategies");

  return (
    <div style={{ fontFamily: "'Inter', 'Arial', sans-serif" }}>
      <PageHero
        eyebrow="Services"
        title="Communication"
        accent="Audits."
        image="/images/admissions-hero.jpg"
        links={ADMISSIONS_NAV}
        audienceSwitch={{ label: "Coaches", href: "/coaches" }}
      />
      <Section>
        <Prose>
          <p>
            We will review your enrollment communication plan as a whole, by student type, by class, or as a select number of pieces (i.e. a combination of emails, letters, text messages, brochures, and/or other print items).
          </p>
          <p>
            You will receive a detailed report with feedback and recommendations on the language, tone, structure, content, format, and overall process currently being used with those communications.
          </p>
          <p>
            Our main goals will be to help you take a more student-centered approach to communication, deliver a clearer message, increase your level of personalization and engagement, tell a better story about your student experience, and differentiate your communications from your competitors.
          </p>
          <p>
            Customization is at the core of everything we do so if there’s something you’re wondering about, or if you have additional questions about our audits, let’s talk.
          </p>
          <p>We’re also happy to combine this service with one of our popular staff training workshops at a cost savings to you.</p>
        </Prose>
        <div className="mt-8">
          <OrangeButton href="/contact">Let’s Talk »</OrangeButton>
        </div>
      </Section>
      <Footer />
    </div>
  );
}

export function CampusVisitAudits() {
  usePageTitle("Campus Visit Audits | Tudor Collegiate Strategies");

  return (
    <div style={{ fontFamily: "'Inter', 'Arial', sans-serif" }}>
      <PageHero
        eyebrow="Services"
        title="Campus Visit"
        accent="Audits."
        image="/images/admissions-hero.jpg"
        links={ADMISSIONS_NAV}
        audienceSwitch={{ label: "Coaches", href: "/coaches" }}
      />
      <Section>
        <Prose>
          <p>
            The “feel” of campus continues to be the most important college decision making factor for the majority of traditional undergraduate students nationwide according to Tudor Collegiate Strategies research.
          </p>
          <p>
            We will help improve the overall in-person visit experience that you currently offer prospective students and their families – namely different customer service aspects, as well as increasing engagement levels between those visitors, your admissions staff, and student tour guides/ambassadors.
          </p>
          <p>Your audit will be broken down into a number of different parts:</p>
          <p>
            Focus group survey – We will conduct a survey of incoming or current first-year students who previously visited your institution during their college search. The survey will focus on the student’s visit experience, how they made their college decision, and what they feel your admissions team and student tour guides need to improve on as they work with the next class of prospective students.
          </p>
          <p>
            Visit communications audit – Ahead of our team’s visit to your campus, we will review all the pre-visit messaging that is currently utilized and sent to prospective students and their families. We will also review any messages a student receives once they register, any additional messaging that is sent up until the day the prospective student comes to campus, as well as any post-visit messaging that is sent within 7-10 days after a student has completed their visit.
          </p>
          <p>
            Campus walking tour audit – On the morning of day one, we will meet with your admissions and campus visit leadership to get a better understanding of the overall visit logistics and pain points, as well as to discuss expectations and identify goals. Following that, we will proceed through the check-in process and experience the entire daily visit just like a prospective student and family would. We will repeat this process on day two.
          </p>
          <p>
            Tour guide meetings – We will meet with a handful of pre-selected student tour guides and have them share their thoughts on the walking tour, tour route, information they share, as well as their onboarding and training processes.
          </p>
          <p>
            Tour guide training – We will provide approximately 90 minutes of communication, relationship building, and customer service training to all available student tour guides.
          </p>
          <p>
            Student Designed Campus Visit Overhaul – On the afternoon of day two, we will meet with a predetermined focus group of between 5-8 current students. We will guide them through designing the “perfect” campus visit if it was up to them to convince their best friend and they were in charge of the planning and execution.
          </p>
          <p>
            At the conclusion of our partnership, we will provide you with a detailed report that includes feedback, as well as recommendations and tips to deliver a more student-centered and engaging visit experience.
          </p>
          <p>
            Customization is at the core of everything we do so if there’s something you’re wondering about, or if you have additional questions about this audit, let’s talk.
          </p>
          <p>We’re also happy to combine this service with one of our popular staff training workshops at a cost savings to you.</p>
        </Prose>
        <div className="mt-8">
          <OrangeButton href="/contact">Let’s Talk »</OrangeButton>
        </div>
      </Section>
      <Footer />
    </div>
  );
}

import { Footer } from "@/components/Footer";
import { OrangeButton, PageHero, Prose, Section } from "@/components/PageHero";
import { CONTACT, LINKS } from "@/content/links";
import { usePageTitle } from "@/hooks/usePageTitle";

const OUTCOMES = [
  "We teach your coaches how to effectively communicate with this generation of teenagers (and their parents), leading to more prospects responding to their recruiting messages.",
  "Your coaches will learn how to use social media the right way, avoiding the mistakes coaches commonly make that turn a recruit off and make it more difficult to connect with them. And, we’ll teach them how to incorporate it into an overall recruiting plan.",
  "How to lead a prospect through the decision making process, enabling your coaches to take control of each recruiting situation and allowing them to more accurately assess exactly where an athlete is in his or her decision making process.",
  "Most importantly: We teach your coaches how to “ask for the sale” and become more confident college recruiters.",
];

const WHY = [
  "We teach coaches real world sales and communication strategies that they need to do their job as recruiters effectively.",
  "They leave our session with more confidence and better tools to use immediately with their recruits.",
  "You learn what other athletic departments at your level are doing to attract high level recruits to their campuses.",
  "Your coaching staff will understand that better recruiting results are a fundamental part of their job as a college coach, and they’ll learn advanced strategies in how to achieve those goals set by your athletic department.",
];

export default function OnSiteCampusWorkshops() {
  usePageTitle("On-Campus Workshops | Tudor Collegiate Strategies");

  return (
    <div style={{ fontFamily: "'Inter', 'Arial', sans-serif" }}>
      <PageHero
        eyebrow="Workshops"
        title="On-Campus"
        accent="Workshops."
        body="We’ve personally trained hundreds of college coaches to be smarter, more effective high level athletic recruiters since we began our popular live training workshops on campuses for close to 15 years."
        image="/images/hero-bg-3.avif"
      />

      <Section>
        <video className="w-full rounded-2xl mb-10" controls preload="metadata">
          <source src={LINKS.workshopVideo} type="video/mp4" />
        </video>
        <Prose>
          <p>Now it’s your athletic department’s turn.</p>
          <p>
            Our proven recruiting training workshops give your coaching staff proven sales, marketing and communication techniques based on our our latest national research with high school prospects and current college student-athletes, as well as customized findings that we uncover during our detail-driven visit to your campus.
          </p>
          <p>
            Whether you’ve had us on campus before, or are scheduling your first training, we give your coaches the updated tools and training they need to dominate their competition. Our team of experts, lead by nationally recognized recruiting expert Dan Tudor, focus on giving your coaches information that they can’t get anywhere else. It’s the most effective professional development training that an athletic administration can provide for their department’s coaches.
          </p>
        </Prose>
        <ul className="mt-8 space-y-4">
          {OUTCOMES.map((item) => (
            <li key={item} className="text-base sm:text-lg pl-5" style={{ color: "#d3dae8", lineHeight: 1.7, borderLeft: "3px solid #e07b2a" }}>
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="navy">
        <h2 className="uppercase mb-4" style={{ fontFamily: "'Bebas Neue', 'Arial Black', sans-serif", fontSize: "clamp(32px, 5vw, 52px)", color: "#fff", fontWeight: 400 }}>
          The Original Dan Tudor Recruiting Workshop
        </h2>
        <Prose>
          <p>
            Nationally recognized recruiting expert Dan Tudor leads this popular two or three day workshop that focuses specifically on making your coaches the most effective recruiters they can be. Here’s what we’ll do during our time with your coaching staff:
          </p>
        </Prose>

        <h3 className="mt-10 mb-3 text-xl font-semibold" style={{ color: "#fff" }}>Our In-Depth Student-Athlete Recruiting Survey</h3>
        <Prose>
          <p>
            Tudor Collegiate Strategies begins our On-Campus Training Workshop by conducting an in-depth focus group survey of your program’s current student-athletes prior to our arrival on campus. We uncover the reasons they chose your college, what they see as your greatest recruiting challenges, and how your coaches could have done a better job when it came to recruiting them to your campus. We research over 30 different aspects of their recruiting experience and teach your coaching staff how to uniquely position and sell your campus and athletic program to this generation of high school prospects using proven techniques.
          </p>
        </Prose>

        <h3 className="mt-10 mb-3 text-xl font-semibold" style={{ color: "#fff" }}>Live Workshop Session</h3>
        <Prose>
          <p>
            We accumulate all of our data and interview research and custom design a five hour interactive workshop for your coaching staff. We’ll give your coaches dozens of proven sales strategies, tips and techniques guaranteed to improve their effectiveness when recruiting their prospects, things like better communication methods, asking the right questions, “connecting” with parents, learning from mistakes we’ve seen happen on other campuses, how to “ask for the sale”, and much, much more. It’s a fast paced, custom designed interactive training session that gives college coaches advanced instruction in becoming highly effective “sales professionals” when they are out representing your program and your university.
          </p>
          <p>
            We also focus on how effective college coaches are establishing deadlines and managing their recruiting timelines, leading to more organized, productive recruiting year after year.
          </p>
        </Prose>

        <h3 className="mt-10 mb-3 text-xl font-semibold" style={{ color: "#fff" }}>Optional Third Day of Training – Campus Visit Assessment</h3>
        <Prose>
          <p>
            If your department chooses, we will stay an additional day on campus to talk to your student-athletes and take them through a focus group session where they critique, and suggest needed alterations to, the campus visit that your visiting recruits experience. In taking them through our proprietary training session, we develop a new prototype campus visit experience that they feel would better sell their generation of student-athlete prospects on your campus. Then, we gather your coaches again for an hour of explaining how they need to change their campus visit focus, and how best to take advantage of this new information that we’ve uncovered. It’s a great way to end an effective three day training experience.
          </p>
        </Prose>
      </Section>

      <Section>
        <h2 className="uppercase mb-6" style={{ fontFamily: "'Bebas Neue', 'Arial Black', sans-serif", fontSize: "clamp(32px, 5vw, 52px)", color: "#fff", fontWeight: 400 }}>
          Why bring us to work with your athletic department?
        </h2>
        <ul className="space-y-4 mb-10">
          {WHY.map((item) => (
            <li key={item} className="text-base sm:text-lg" style={{ color: "#d3dae8", lineHeight: 1.7 }}>
              {item}
            </li>
          ))}
        </ul>
        <p className="text-base sm:text-lg mb-8" style={{ color: "#d3dae8", lineHeight: 1.7 }}>
          Contact Dan Tudor directly at{" "}
          <a href={`mailto:${CONTACT.danEmail}`} style={{ color: "#e07b2a" }}>{CONTACT.danEmail}</a> or by phone at {CONTACT.text} with questions or to schedule your workshop.
        </p>
        <OrangeButton href="/contact">Schedule Your Workshop »</OrangeButton>
      </Section>

      <Footer />
    </div>
  );
}

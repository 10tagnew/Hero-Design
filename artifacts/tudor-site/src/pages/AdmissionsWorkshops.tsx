import { Footer } from "@/components/Footer";
import { OrangeButton, PageHero, Prose, Section } from "@/components/PageHero";
import { ADMISSIONS_NAV } from "@/pages/Admissions";
import { usePageTitle } from "@/hooks/usePageTitle";

const HELP = [
  "Provide and reinforce a strong foundation",
  "Improve your team’s customer service, confidence, and critical thinking",
  "Create more engagement with prospective students and families",
  "Help your admissions counselors manage their time and territories more effectively",
  "Improve collaboration between departments, and with leadership",
];

export default function AdmissionsWorkshops() {
  usePageTitle("Admissions Training Workshops | Tudor Collegiate Strategies");

  return (
    <div style={{ fontFamily: "'Inter', 'Arial', sans-serif" }}>
      <PageHero
        eyebrow="Services"
        title="Admissions Training"
        accent="Workshops."
        image="/images/admissions-hero.jpg"
        links={ADMISSIONS_NAV}
        audienceSwitch={{ label: "Coaches", href: "/coaches" }}
      />
      <Section>
        <Prose>
          <p>
            Tudor Collegiate Strategies (TCS) has become the go-to training partner that helps college and university admission and enrollment marketing professionals become more effective recruiters, territory managers, communicators, writers, marketers, and leaders.
          </p>
          <p>
            Since 2014 we’ve delivered almost 300 workshops and we’d love to have the opportunity to partner with you and your team. Instead of sending a few people to a conference, bring us to campus so that everyone can benefit!
          </p>
          <p>
            If you’re ready to book your workshop and would like to talk about availability, connect with us and we’ll get back to you within 24 hours. If you’re looking for more more details on our training options, keep reading.
          </p>
          <p>
            Our engaging workshops are effective for both new and veteran staff working with traditional or non-traditional students. We have a team of enrollment management and communication experts who will equip everyone with sales tools as well as the latest best practices around how to connect, build personal relationships and trust, create engagement, communicate value, and drive action. The end result will be a more confident, proactive, and efficient team that knows how to get results. And remember, effective training is also a key component of staff retention.
          </p>
          <p>Popular workshop offerings are outlined below, but keep in mind that customization is at the core of everything we do.</p>
        </Prose>

        <h2 className="mt-12 mb-3 text-2xl font-semibold" style={{ color: "#fff" }}>RECRUITING 101 WORKSHOP: THE BASICS</h2>
        <Prose>
          <p>Our most requested training workshop is a two-day experience.</p>
          <p>
            Prior to this training we conduct a unique focus group survey with your current or incoming first-year students to get key insights about their college search and decision making processes. The results are shared with all attendees, and they allow us to further customize your workshop.
          </p>
          <p>
            Day one involves 6 to 7 hours of in-person learning, sharing, and strategizing. We’ll talk about what it means to work in Higher Ed, how this generation of students is navigating their college search, and we’ll provide proven sales, communication, and relationship building strategies, tips and techniques that everyone can immediately put into practice. Topics include organizing your day, differentiating the experiences you offer, personalization, getting conversations started, the importance of leading the conversation, asking direct and intentional questions, best practices for emails, letters, phone calls, text messages, and social media, storytelling, communicating with parents, talking about cost and your school’s value proposition, territory management, fall travel, and more!
          </p>
          <p>These engaging sessions will help your staff better represent your college or university on campus, online, and on the road.</p>
          <p>
            On day two we take the time to meet 1-on-1 with each admissions and enrollment marketing staff member and leader, giving them additional personalized training and direction based on their individual needs and experience.
          </p>
        </Prose>

        <h2 className="mt-12 mb-3 text-2xl font-semibold" style={{ color: "#fff" }}>YIELD WORKSHOP</h2>
        <Prose>
          <p>This one-day workshop focuses on a variety of yield and conversion topics.</p>
          <p>
            The morning session will be 3 to 4 hours of group training and discussion, and the afternoon will consist of 1-on-1 meetings with various admissions and enrollment marketing staff members.
          </p>
          <p>
            Frequent topics for the group training include prioritizing within your admitted student population, key questions to ask your admitted students, admitted student events, effective communication with parents, overcoming objections and concerns, storytelling, closing and making the ‘the ask’, and preventing melt.
          </p>
        </Prose>

        <h2 className="mt-12 mb-3 text-2xl font-semibold" style={{ color: "#fff" }}>RECRUITING PLUS TRAINING PACKAGE</h2>
        <Prose>
          <p>This option includes the two-day ‘Recruiting 101’ workshop (usually done in the summer or fall), plus the one-day yield workshop (usually done in the late winter or spring).</p>
        </Prose>

        <h2 className="mt-12 mb-3 text-2xl font-semibold" style={{ color: "#fff" }}>YEARLONG TRAINING PACKAGE</h2>
        <Prose>
          <p>
            This option will include six different training touchpoints throughout the recruiting cycle. Two will be in-person (the ‘Recruiting 101’ workshop and the Yield workshop), and four will be done virtually via Zoom. Three of the four virtual sessions will be roundtable discussions lasting between 45 minutes-1 hour. The final virtual session will be a second set of 1-on-1 meetings with each admissions and enrollment marketing staff member and leader.
          </p>
        </Prose>

        <h2 className="mt-12 mb-3 text-2xl font-semibold" style={{ color: "#fff" }}>ADMISSIONS & ATHLETICS WORKSHOP PACKAGE</h2>
        <Prose>
          <p>
            This can be done as a one-day or two-day workshop. Prior to the training we conduct two unique focus group surveys with your current or incoming first-year students (one with non-athletes, and one with athletes) to get key insights about their college search and decision making processes. The workshop includes a joint training component with your entire admissions and athletic staffs, as well as some separate training for each group led by different members of the Tudor Collegiate Strategies team. If the two-day option is selected, we will also conduct 1-on-1 meetings with various staff members.
          </p>
        </Prose>
      </Section>

      <Section tone="navy">
        <h2 className="uppercase mb-6" style={{ fontFamily: "'Bebas Neue', 'Arial Black', sans-serif", fontSize: "clamp(28px, 4vw, 44px)", color: "#fff", fontWeight: 400 }}>
          What these workshops will help you do
        </h2>
        <ul className="space-y-3 mb-8">
          {HELP.map((item) => (
            <li key={item} className="text-base sm:text-lg" style={{ color: "#d3dae8" }}>{item}</li>
          ))}
        </ul>
        <Prose>
          <p>We’re ready to take all the organization off your to-do list. To learn more about cost, availability, and additional next steps, contact us.</p>
        </Prose>
        <div className="mt-8">
          <OrangeButton href="/contact">Contact Us »</OrangeButton>
        </div>
      </Section>
      <Footer />
    </div>
  );
}

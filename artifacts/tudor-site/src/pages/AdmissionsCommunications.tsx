import { Footer } from "@/components/Footer";
import { OrangeButton, PageHero, Prose, Section } from "@/components/PageHero";
import { ADMISSIONS_NAV } from "@/pages/Admissions";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function AdmissionsCommunications() {
  usePageTitle("Enrollment Communications | Tudor Collegiate Strategies");

  return (
    <div style={{ fontFamily: "'Inter', 'Arial', sans-serif" }}>
      <PageHero
        eyebrow="Services"
        title="Enrollment"
        accent="Communications."
        image="/images/admissions-hero.jpg"
        links={ADMISSIONS_NAV}
        audienceSwitch={{ label: "Coaches", href: "/coaches" }}
      />
      <Section>
        <Prose>
          <p>
            According to the latest Tudor Collegiate Strategies research (May, 2024) on frequency of communication that students were comfortable receiving from colleges and universities during their search, 60.4% told us they preferred one email per week. Only 18.1% were comfortable receiving multiple emails in the same week. It also might surprise you that 94.1% of students wanted to receive letters during their college search. When it comes to phone calls, do you know why students don’t answer their phone? We do. And would it surprise you to know that the majority of students do not want to receive a text message from a college or university until they have either applied or been admitted.
          </p>
          <p>
            Now, how would prospective students describe those emails, letters, text messages, and phone calls that make up your enrollment communications plan? Does everything come from a general email address and have a similar look and feel to what they’re receiving from most other colleges and universities – tons of facts, figures, and generalized statements written in robotic and overly formal, outdated language?
          </p>
          <p>
            Tudor Collegiate Strategies research over the past three years says only 16.1% of students felt that what they received from colleges and universities was very personal.
          </p>
          <p>
            There is power in building personalized, 1-on-1 relationships! Let our team help you make every contact more meaningful. Sending research-based, personalized, relevant, and engaging communications to prospective students has never been more important.
          </p>
          <p>And don’t forget about parents. They require separate personalized messaging versus just CCing them on student emails.</p>
          <p>Whatever your needs are, our team of experts is ready to help.</p>
          <p>
            Services we offer include yearlong, research-based monthly email campaigns that target high school seniors at all stages, plus their parents (our most popular service); Inquiry specific communications; Yield specific communications; Melt communications; Parent communications; Underclassmen communications; Event communications, and more.
          </p>
          <p>
            Customization is at the core of everything we do, so if you’d like more information about a certain type of communication work, or you have other questions, let’s talk.
          </p>
        </Prose>

        <h2 className="mt-12 mb-4 text-2xl font-semibold" style={{ color: "#fff" }}>HOW OUR YEARLONG MONTHLY EMAIL CAMPAIGNS WORK:</h2>
        <Prose>
          <p>
            We conduct survey research with both incoming and current students, and we combine those results with our database of national research on communication preferences and college decision-making factors.
          </p>
          <p>
            We then partner with your admission and enrollment marketing team to create monthly email campaigns that are data driven and student-centered – they target all the different groups of high school seniors (prospects, inquiries, incomplete apps, and admits), as well as juniors.
          </p>
          <p>
            The focus of your monthly messaging will be key topics that make up your school’s value proposition – things like your location, campus life, academic environment, financial aid/affordability, community, and outcomes. Our goal is to not only tell your school’s unique story, but also create engagement that leads to action, including additional conversations between students, parents, and your admissions counselors.
          </p>
          <p>
            In addition, we create both parent and high school guidance counselor communications each month to engage and help cultivate relationships with those important influencers.
          </p>
          <p>
            Each monthly communication plan also includes talking points for the admissions counselors that tie in with that month’s messaging topic. These are questions they can utilize during various conversations with students. And we also provide you with a monthly social media focus that includes content recommendations.
          </p>
          <p>
            When needed we will craft various ad hoc emails, letters, and text messages to target specific groups of students, and to push specific actions.
          </p>
          <p>
            Once those seniors start to choose your college or university, we will provide an additional set of monthly messages for those committed/deposited students (and their parents) to help prevent melt.
          </p>
          <p>
            We also train the entire admissions and enrollment marketing group on how to effectively engage, lead the conversation, build relationships, and guide students and families through the college search process.
          </p>
        </Prose>

        <h2 className="mt-12 mb-4 text-2xl font-semibold" style={{ color: "#fff" }}>THE RESULTS?</h2>
        <Prose>
          <p>
            Our clients consistently tell us that besides higher unique open and click rates, the engagement they get from students and parents is at a level they’ve never seen before. Our messaging also helps admissions counselors better understand the mindset of more students in their territories, which results in more targeted outreach and higher levels of personalized customer service.
          </p>
          <p>Check out these responses that two of our college partners received from prospective students after they received a TCS generated email:</p>
          <p>“I have been following your emails and you have influenced my consideration for &lt;College Name&gt;! Thank you for putting in the time to help me find my future! :)”</p>
          <p>
            “I just wanted to tell you that, even though this email was more than likely sent by a robot, receiving this meant a lot to me. I get all sorts of emails from colleges that contain nothing but shallow compliments and information on the school. It has been a while since I have felt such a personal touch from a piece of college-related mail. Even if this will only be seen by a computer and all I get back is a quick “thank you,” email, I hope you know that it was really therapeutic to write this. I am excited to look further into your school.”
          </p>
          <p>And here’s what an Admissions Counselor had to say about our messaging:</p>
          <p>
            “I cannot believe the amount of responses I have already received from your emails! One person has already signed up for a campus visit, and the depth of the responses is amazing. One of them literally brought tears to my eyes!”
          </p>
          <p>
            Numerous colleges and universities we’ve worked with have achieved record first-year enrollment thanks in part to our partnership. We’ve also helped multiple schools increase their application numbers, FAFSA completion rates, number of campus visits, as well as lower their “melt.”
          </p>
          <p>Contact us to start a conversation about your specific communication needs, pricing, and timing.</p>
        </Prose>
        <div className="mt-8">
          <OrangeButton href="/contact">Contact Us »</OrangeButton>
        </div>
      </Section>
      <Footer />
    </div>
  );
}

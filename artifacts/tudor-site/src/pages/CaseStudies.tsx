import { Footer } from "@/components/Footer";
import { PageHero, Prose, Section } from "@/components/PageHero";
import { usePageTitle } from "@/hooks/usePageTitle";

const QUOTES = [
  {
    quote:
      "Thank you so much for all of your help and insight over this past year. Last week I signed one of our best classes ever here at our University. I am very excited and know that a big part of it was making big changes that you recommended in the our overall recruiting strategy. I really appreciate it and will continue to use your techniques and spread the word around the department about what you’ve meant to our program! Thank you again! You guys are recruiting geniuses.",
    by: "Division I Head Coach from Kansas",
  },
  {
    quote:
      "I got my first 2009 prospect to commit!!!! In the past I never would have asked her to commit this early. I asked and she committed!!!! It never would have happened if I hadn’t been to your conference. I have taken everything that you taught us there and am in the works of applying it all. I really have to say that it is working out really really well. Thanks so much. I told everybody about the conference and about you in our head coaches meeting yesterday. Our AD does get your emails and said that what you send out is quality stuff. I am meeting with our women’s basketball and hockey to share some of the ideas that you passed onto us.",
    by: "Division II Head Coach from Minnesota",
  },
  {
    quote:
      "I am writing with good “follow-up” news! The recruit that I and asked for your help with committed to us! The unofficial visit to campus with the athlete and their parents went perfectly. At the end, we encouraged him to visit and research other schools, but challenged him to give us the early commitment if we were the one he really wanted. We gave him a chance to claim the early spot until March 31st. Last Tuesday, a week before the deadline, he called and said ‘yes’. So, I just wanted to say thank you for the prompt response to my question on a very important visit and the time you put into the feedback you gave. And most importantly, thanks for your part in helping our D1 program get the earliest commitment to date!",
    by: "Division I Head Coach from Ohio",
  },
  {
    quote:
      "Dan, you’re the man! He committed to our program this afternoon and said he couldn’t be happier. Thank you for all your help and support for us as a new client, it is greatly appreciated.",
    by: "Division III Head Coach from New York",
  },
  {
    quote:
      "I have to tell you since I’ve been working with you the last year the response I get from recruits has really improved dramatically. My whole writing style has changed. I’m really looking forward to getting our first full TRS Plan soon and continuing to learn from you.",
    by: "Division II Head Coach from California",
  },
];

export default function CaseStudies() {
  usePageTitle("Case Studies & Testimonials | Tudor Collegiate Strategies");

  return (
    <div style={{ fontFamily: "'Inter', 'Arial', sans-serif" }}>
      <PageHero
        eyebrow="Case Studies & Testimonials"
        title="What coaches"
        accent="have told us."
        image="/images/hero-bg-2.avif"
      />
      <Section>
        <Prose>
          <p>
            We do not give out the names and contact information of our clients that we work with due to the confidential nature of college recruiting. We hope that you understand this policy, and see it as a strength of the relationship that we have with colleges and coaches around the country.
          </p>
          <p>
            However, we can share a sample of the feedback that we have received from clients, conference attendees, and workshop participants over the past few years:
          </p>
        </Prose>
        <div className="mt-10 space-y-5">
          {QUOTES.map((item) => (
            <blockquote key={item.by} className="rounded-2xl p-6" style={{ backgroundColor: "#141414" }}>
              <p className="text-base sm:text-lg mb-4" style={{ color: "#d3dae8", lineHeight: 1.7 }}>
                “{item.quote}”
              </p>
              <footer className="text-sm font-semibold" style={{ color: "#e07b2a" }}>
                – {item.by}
              </footer>
            </blockquote>
          ))}
        </div>
      </Section>
      <Footer />
    </div>
  );
}

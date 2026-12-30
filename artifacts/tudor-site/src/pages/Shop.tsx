import { Footer } from "@/components/Footer";
import { PageHero, Section } from "@/components/PageHero";
import { usePageTitle } from "@/hooks/usePageTitle";

const BOOKS = [
  {
    title: "Freaking Awesome Campus Recruiting Visits",
    price: "$29.95",
    was: "$39.95",
    href: "https://dantudor.com/product/freaking-awesome-campus-recruiting-visits/",
    body: "Campus recruiting visits are the life-blood of a successful college program. In this book, college coaches will learn how to take their campus recruit visits from ordinary, to extraordinary.",
  },
  {
    title: "SELLING FOR COACHES: Advanced Recruiting for College Coaches",
    price: "$29.95",
    was: "$39.95",
    href: "https://dantudor.com/product/selling-for-coaches-advanced-recruiting-for-college-coaches/",
    body: "This is a book that you can use season after season to create winning recruiting plans for you and your program. Written by nationally recognized recruiting expert Dan Tudor, this guide will be the first step in your new approach to recruiting that will give you better results with less stress and work.",
  },
  {
    title: "The Ultimate Q&A Guide for College Admissions Counselors",
    price: "$22.75",
    was: "$35.00",
    href: "https://dantudor.com/product/the-ultimate-qa-guide-for-college-admissions-counselors/",
    body: "275 questions for prospective students across 11 themed sections, plus 50 bonus questions for parents. A Q&A idea playbook for conversations with a generation of students who aren’t always easy to get to open up.",
  },
  {
    title: "WHAT THEY DIDN’T TEACH YOU ABOUT RECRUITING: Coaches Workbook",
    price: "$29.95",
    was: "$39.95",
    href: "https://dantudor.com/product/what-they-didnt-teach-you-about-recruiting-coaches-workbook/",
    body: "This second in our series of special recruiting workbooks takes college coaches through 18 things that college coaches were never formally taught in order to recruit effectively, and lays out strategies to overcome and correct these common mistakes.",
  },
];

export default function Shop() {
  usePageTitle("Shop | Tudor Collegiate Strategies");

  return (
    <div style={{ fontFamily: "'Inter', 'Arial', sans-serif" }}>
      <PageHero
        eyebrow="Shop"
        title="Books and"
        accent="recruiting guides."
        body="Showing all 4 results. Purchases are completed on the Tudor Collegiate Strategies shop."
        image="/images/hero-bg-3.avif"
      />
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BOOKS.map((book) => (
            <a
              key={book.title}
              href={book.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl p-6"
              style={{ backgroundColor: "#141414", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#e07b2a" }}>Sale!</p>
              <p className="text-xl font-semibold mb-3" style={{ color: "#fff", lineHeight: 1.3 }}>{book.title}</p>
              <p className="text-sm mb-4" style={{ color: "#9aa6bf", lineHeight: 1.6 }}>{book.body}</p>
              <p className="text-sm" style={{ color: "#fff" }}>
                <span style={{ color: "#6b7a9a", textDecoration: "line-through", marginRight: 8 }}>{book.was}</span>
                {book.price}
              </p>
            </a>
          ))}
        </div>
      </Section>
      <Footer />
    </div>
  );
}

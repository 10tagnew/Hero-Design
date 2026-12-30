import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { RecruitingWebsites } from "@/components/RecruitingWebsites";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function RecruitingWebsitesPage() {
  usePageTitle("Recruiting Websites | Tudor Collegiate Strategies");

  return (
    <div style={{ fontFamily: "'Inter', 'Arial', sans-serif", backgroundColor: "#000" }}>
      <section className="relative w-full" style={{ minHeight: 180, backgroundColor: "#000" }}>
        <Nav />
        <div className="px-5 sm:px-8 md:px-10 pt-32 pb-8">
          <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "#e07b2a", letterSpacing: "0.2em" }}>
            Recruiting Websites
          </p>
          <h1
            className="uppercase"
            style={{
              fontFamily: "'Bebas Neue', 'Arial Black', sans-serif",
              fontSize: "clamp(40px, 7vw, 80px)",
              lineHeight: 0.95,
              color: "#fff",
              fontWeight: 400,
            }}
          >
            Sites That Demand Attention
          </h1>
        </div>
      </section>
      <RecruitingWebsites />
      <Footer />
    </div>
  );
}

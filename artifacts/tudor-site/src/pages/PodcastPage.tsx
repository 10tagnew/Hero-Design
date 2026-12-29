import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { Podcast } from "@/components/Podcast";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function PodcastPage() {
  usePageTitle("College Recruiting Weekly Podcast | Tudor Collegiate Strategies");

  return (
    <div style={{ fontFamily: "'Inter', 'Arial', sans-serif" }}>
      <PageHero
        eyebrow="Podcast"
        title="College Recruiting"
        accent="Weekly Podcast."
        body="Dan Tudor - Tudor Collegiate Strategies"
        image="/images/hero-bg-2.avif"
      />
      <Podcast />
      <Footer />
    </div>
  );
}

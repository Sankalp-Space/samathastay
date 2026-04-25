import Hero from "@/components/home/Hero";
import AboutPreview from "@/components/home/AboutPreview";
import FeaturedRooms from "@/components/home/FeaturedRooms";
import ExperiencesHighlight from "@/components/home/ExperiencesHighlight";
import CTABanner from "@/components/home/CTABanner";
import StatsBar from "@/components/home/StatsBar";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <AboutPreview />
      <FeaturedRooms />
      <ExperiencesHighlight />
      <CTABanner />
    </>
  );
}

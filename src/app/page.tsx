import { HeroSection } from "@/components/HeroSection";
import { ServicesGrid } from "@/components/ServicesGrid";
import { AboutUsSection } from "@/components/AboutUsSection";
import { DogHotelSection } from "@/components/DogHotelSection";
import { ReservationSection } from "@/components/ReservationSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesGrid />
      <AboutUsSection />
      <DogHotelSection />
      <ReservationSection />
    </>
  );
}

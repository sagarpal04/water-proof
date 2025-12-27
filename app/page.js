import Hero from "@/components/sections/Hero";
import Highlights from "@/components/sections/Highlights";
import ServicesPreview from "@/components/sections/ServicesPreview";
import Testimonials from "@/components/sections/Testimonials";
import Brands from "@/components/sections/Brands";

export default function Home() {
  return (
    <>
      <Hero />
      <Highlights />
      <ServicesPreview />
      <Brands />
      <Testimonials />
    </>
  );
}

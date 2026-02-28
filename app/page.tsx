import Hero from "./components/sections/Hero/Hero";
import Differentials from "./components/sections/Differentials/Differentials";
import ProceduresGrid from "./components/sections/Procedures/ProceduresGrid";
import Numbers from "./components/sections/Numbers/Numbers";
import Testimonials from "./components/sections/Testimonials/Testimonials";
import UnitsSection from "./components/sections/UnitsSection/UnitsSection";
import InstagramFeed from "./components/sections/InstagramFeed/InstagramFeed";
import BrandsSection from "./components/sections/BrandsSection/BrandsSection";
import HomeCTA from "./components/sections/HomeCTA/HomeCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Numbers />
      <Differentials />
      <ProceduresGrid />
      <Testimonials />
      <UnitsSection />
      <BrandsSection />
      <InstagramFeed />
      <HomeCTA />
    </>
  );
}

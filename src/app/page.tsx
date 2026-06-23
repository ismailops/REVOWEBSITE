import Hero from "@/components/Hero";
import ProblemAwareness from "@/components/ProblemAwareness";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import Testimonials from "@/components/Testimonials";
import Founder from "@/components/Founder";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <ProblemAwareness />
      <Services />
      <Pricing />
      <Process />
      <FAQ />
      <Testimonials />
      <Founder />
      <Contact />
    </>
  );
}

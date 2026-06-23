import Hero from "@/components/Hero";
import ProblemAwareness from "@/components/ProblemAwareness";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Trust from "@/components/Trust";
import About from "@/components/About";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <ProblemAwareness />
      <HowItWorks />
      <Pricing />
      <Trust />
      <About />
      <CTA />
    </>
  );
}

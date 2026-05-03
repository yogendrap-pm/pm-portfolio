import Loader from "@/components/ui/Loader";
import Cursor from "@/components/ui/Cursor";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import MarqueeTicker from "@/components/ui/MarqueeTicker";
import Journey from "@/components/sections/Journey";
import CaseStudies from "@/components/sections/CaseStudies";
import QuoteBlock from "@/components/ui/QuoteBlock";
import Artifacts from "@/components/sections/Artifacts";
import Frameworks from "@/components/sections/Frameworks";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import HumanSide from "@/components/sections/HumanSide";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Loader />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <MarqueeTicker />
        <Journey />
        <CaseStudies />
        <QuoteBlock
          quote={`The best product decisions look obvious in hindsight — because someone spent months making them that way.`}
          highlight="look obvious in hindsight"
          attr="— product management truth"
        />
        <Artifacts />
        <Frameworks />
        <Skills />
        <Projects />
        <HumanSide />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

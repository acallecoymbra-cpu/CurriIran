import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { PhotoDivider } from "@/components/PhotoDivider";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { useReveal } from "@/hooks/use-reveal";

const Index = () => {
  useReveal();

  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Skills />
        <About />
        <Experience />
        <PhotoDivider />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default Index;

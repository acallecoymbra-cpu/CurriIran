import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => (
  <>
    <Navigation />
    <main>
      <Hero />
      <Skills />
      <About />
      <Experience />
      <Contact />
    </main>
    <Footer />
  </>
);

export default Index;

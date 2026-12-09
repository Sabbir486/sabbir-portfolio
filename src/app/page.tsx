import { Contact } from "@/components/Contact";
import { Education, Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Research } from "@/components/Research";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <div id="top">
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Education />
        <Experience />
        <Research />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

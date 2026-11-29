import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import ProjectsGrid from "@/components/ProjectsGrid";
import Workshop from "@/components/Workshop";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <About />
        <Experience />
        <ProjectsGrid />
        <Workshop />
        <Skills />
        <Contact />
      </main>
    </>
  );
}

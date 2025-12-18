import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Stack from "@/components/Stack";
import Quality from "@/components/Quality";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="min-h-screen font-sans bg-background text-text selection:bg-primary/30 selection:text-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Stack />
        <Quality />
        <Contact />
      </main>
    </div>
  );
}

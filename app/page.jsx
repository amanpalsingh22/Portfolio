import About from "@/components/bento/About";
import Contact from "@/components/bento/Contact";
import Experience from "@/components/bento/Experience";
import Footer from "@/components/bento/Footer";
import Hero from "@/components/bento/Hero";
import Navbar from "@/components/bento/Navbar";
import Skills from "@/components/bento/Skills";
import Work from "@/components/bento/Work";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

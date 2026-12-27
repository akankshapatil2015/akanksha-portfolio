import About from '@/components/About';
import Blog from '@/components/Blog';
import CaseStudies from '@/components/CaseStudies';
import Contact from '@/components/Contact';
import Education from '@/components/Education';
import Experience from '@/components/Experience';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Highlights from '@/components/Highlights';
import Navbar from '@/components/Navbar';
import Projects from '@/components/Projects';
import RevealObserver from '@/components/RevealObserver';
import ScrollToTop from '@/components/ScrollToTop';
import Skills from '@/components/Skills';
import SkillsMarquee from '@/components/SkillsMarquee';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SkillsMarquee />
        <About />
        <Experience />
        <Education />
        <CaseStudies />
        <Projects />
        <Blog />
        <Skills />
        <Highlights />
        <Contact />
        <ScrollToTop />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}

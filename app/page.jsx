import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Work from '@/components/Work';
import CreativeWork from '@/components/CreativeWork';
import About from '@/components/About';
import Services from '@/components/Services';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

// Each line is one section of the page. Move a line to reorder the page.
export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <CreativeWork />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

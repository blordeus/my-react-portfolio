import Head from "next/head";
import { ThemeProvider } from "next-themes";
import Header from "../components/studio/Header";
import Hero from "../components/studio/Hero";
import SelectedWork from "../components/studio/SelectedWork";
import CreativeWork from "../components/studio/CreativeWork";
import Services from "../components/studio/Services";
import About from "../components/studio/About";
import Contact from "../components/studio/Contact";
import Footer from "../components/studio/Footer";
import { name, discipline, heroCopy } from "../data/studio-content";

export default function Home() {
  return (
    <ThemeProvider attribute="data-color-mode" defaultTheme="light" enableSystem={false}
      enableColorScheme={false} storageKey="bryan-lordeus-color-mode">
      <div className="studio-page">
        <Head>
          <title>{name} | {discipline}</title>
          <meta name="description" content={heroCopy} />
          <meta property="og:title" content={name + " | " + discipline} />
          <meta property="og:description" content={heroCopy} />
          <meta property="og:type" content="website" />
          <meta property="og:image" content="https://www.bryanlordeus.com/assets/hero.webp" />
          <meta name="twitter:card" content="summary_large_image" />
          <link rel="icon" href="/assets/favicon.ico" />
          <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" />
          <link rel="preload" href="/assets/dm-serif-display.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
          <link rel="preload" href="/assets/geist.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
          <link rel="preload" href="/assets/hero.webp" as="image" />
        </Head>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">
          <Hero />
          <SelectedWork />
          <CreativeWork />
          <Services />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

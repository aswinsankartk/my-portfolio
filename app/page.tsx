import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Photography from "@/components/Photography";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Experience from "@/components/Experience";
import PixelTrail from "@/components/fancy/background/pixel-trail";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Aswin Sankar TK",
    alternateName: "Aswin Sankar",
    url: "https://aswinsankartk.com/",
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />
      <Navbar />
      <main className="relative isolate overflow-hidden selection:bg-selection-yellow bg-sand">
        <PixelTrail
          pixelSize={24}
          fadeDuration={500}
          pixelClassName="bg-yellow"
        />
        <div className="relative z-10">
          <Hero />
          <About />
          <Projects />
          <Photography />
          <Experience />
          <Skills />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}

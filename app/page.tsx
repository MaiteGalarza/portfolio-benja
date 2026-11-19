import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import English from "@/components/sections/English";
import Hero from "@/components/sections/Hero";
import Hunda from "@/components/sections/Hunda";
import InterAir from "@/components/sections/InterAir";
import London from "@/components/sections/London";
import NextStep from "@/components/sections/NextStep";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Hunda />
        <English />
        <London />
        <InterAir />
        <NextStep />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

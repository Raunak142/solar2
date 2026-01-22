import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import WhoWeServe from "@/components/sections/WhoWeServe";
import Features from "@/components/sections/Features";
import Benefits from "@/components/sections/Benefits";
import About from "@/components/sections/About";
import Reviews from "@/components/sections/Reviews";
import Blog from "@/components/sections/Blog";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import Loader from "@/components/ui/Loader";

export default function Home() {
  return (
    <main>
      <Loader />
      <Header />
      <Hero />
      <WhoWeServe />
      <Features />
      <Benefits />
      <About />
      <Reviews />
      <Blog />
      <CTA />
      <Footer />
      
    </main>
  );
}

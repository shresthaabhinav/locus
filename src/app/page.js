import CustomCursor from "@/components/customCursor/page";
import Navbar from "@/components/navbar/page";
import ParticlesBackground from "@/components/particlesBackground/page";
import About from "@/sections/about/page";
import Contact from "@/sections/contact/page";
import Footer from "@/sections/footer/page";
import Home from "@/sections/home/page";
import OurClients from "@/sections/ourclients/page";
import Services from "@/sections/whyUs/page";
import WhyUs from "@/sections/services/page";

export default function App() {
  return (
    <>
      <div className="relative gradient text-white">
        <CustomCursor />
        <ParticlesBackground />
        <Navbar />
        <Home />
      </div>
      <About/>
      <WhyUs/>
      <Services />
      <OurClients />
      <Contact />
      <Footer />
    </>
  );
}

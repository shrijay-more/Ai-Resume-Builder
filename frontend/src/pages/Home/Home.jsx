import Navbar from "../../components/Navbar/Navbar.jsx";
import Hero from "../../components/Hero/Hero.jsx";
import ResumeShowcase from "../../components/ResumeShowcase/ResumeShowcase.jsx";
import Features from "../../components/Features/Features.jsx";
import HowItWorks from "../../components/HowItWorks/HowItWorks.jsx";
import CTA from "../../components/CTA/CTA.jsx";
import Footer from "../../components/Footer/Footer.jsx";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <ResumeShowcase />
      <Features />
      <HowItWorks />
      <CTA />
      <Footer />
    </>
  );
}

export default Home
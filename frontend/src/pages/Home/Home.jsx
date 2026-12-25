import Navbar from "../../components/HomePage/Navbar/Navbar.jsx";
import Hero from "../../components/HomePage/Hero/Hero.jsx";
import ResumeShowcase from "../../components/HomePage/ResumeShowcase/ResumeShowcase.jsx";
import Features from "../../components/HomePage/Features/Features.jsx";
import HowitWorks from "../../components/HomePage/HowItWorks/HowitWorks.jsx";
import CTA from "../../components/HomePage/CTA/CTA.jsx";
import Footer from "../../components/HomePage/Footer/Footer.jsx";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <ResumeShowcase />
      <Features />
      <HowitWorks />
      <CTA />
      <Footer />
    </>
  );
}

export default Home
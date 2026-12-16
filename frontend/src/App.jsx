import Navbar from "./components/Navbar/Navbar.jsx"
import Hero from "./components/Hero/Hero.jsx"
import ResumeShowcase from "./components/ResumeShowcase/ResumeShowcase.jsx"
import Features from "./components/Features/Features.jsx"
import HowitWorks from "./components/HowItWorks/HowitWorks.jsx"
import CTA from "./components/CTA/CTA.jsx"
import Footer from "./components/Footer/Footer.jsx"
function App() {

  return (
    <div>
      <Navbar/>
      <Hero/>
      <ResumeShowcase/>
      <Features/>
      <HowitWorks/>
      <CTA/>
      <Footer/>
    </div>
  )
}

export default App

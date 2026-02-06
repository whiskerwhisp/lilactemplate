import Navbar from "@/sections/navbar"
import Hero from "@/sections/hero"
import Intro from "@/sections/intro"
import Specialties from "@/sections/specialties"
import Split from "@/sections/split"
import About from "@/sections/about"
import Office from "@/sections/office"
import FAQ from "@/sections/FAQs"
import ProfessionalBG from "@/sections/professionalBG"
import CTA from "@/sections/CTA"
import Footer from "@/sections/footer"
const page = () => {
  return (
    <>
      <Navbar />
      <Hero/>
      <Intro/>
      <Specialties/>
      <Split/>
      <About/>
      <Office/>
      <FAQ/>
      <ProfessionalBG/>
      <CTA/>
      <Footer/>
      </>
    
  )
}

export default page;

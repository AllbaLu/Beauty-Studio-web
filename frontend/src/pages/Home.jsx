import Hero from '../components/Hero/Hero'
import AboutSection from '../components/AboutSection/AboutSection'
import Services from '../components/Services/Services'
import Reviews from '../components/Reviews/Reviews'
import BeautyTips from '../components/BeautyTips/BeautyTips'
import AppointmentSection from '../components/AppointmentSection/AppointmentSection'
import ContactSection from '../components/ContactSection/ContactSection'

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <Services />
      <Reviews />
      <BeautyTips />
      <AppointmentSection />
      <ContactSection />
    </>
  )
}

'use client'

import dynamic from 'next/dynamic'
import TopBar from './TopBar'
import Navbar from './Navbar'
import Hero from './Hero'
import ServiceBar from './ServiceBar'
import SectorsSlider from './SectorsSlider'
import AboutSection from './AboutSection'
import CoreServices from './CoreServices'
import GlobalPresenceMapLazy from './GlobalPresenceMapLazy'
import NewsSection from './NewsSection'
import WhyChooseUs from './WhyChooseUs'
import ProcessSection from './ProcessSection'
import Testimonials from './Testimonials'
import HomeTrustSignals from './HomeTrustSignals'
import Footer from './Footer'

const StandardsMarqueeLazy = dynamic(() => import('./StandardsMarquee'), {
  ssr: false,
  loading: () => (
    <section
      id="certifications-standards"
      className="relative min-h-[180px] bg-[#030a16]"
      aria-label="Certifications loading"
    />
  ),
})

export default function HomePage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <Hero />
      <ServiceBar />
      <SectorsSlider />
      <AboutSection />
      <CoreServices />
      <GlobalPresenceMapLazy />
      <NewsSection />
      <WhyChooseUs />
      <ProcessSection />
      <Testimonials />
      <StandardsMarqueeLazy />
      <HomeTrustSignals />
      <Footer />
    </>
  )
}

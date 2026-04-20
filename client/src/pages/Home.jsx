import Hero from '../components/home/Hero'
import Stats from '../components/home/Stats'
import WhatWeDo from '../components/home/WhatWeDo'
import WhyUs from '../components/home/WhyUs'
import Testimonials from '../components/home/Testimonials'
import CTA from '../components/home/CTA'

export default function Home() {
  return (
    <main>
      <Hero />
      <Stats />
      <WhatWeDo />
      <WhyUs />
      <Testimonials />
      <CTA />
    </main>
  )
}

import Hero from '@/components/hero'
import Navbar from '@/components/navbar'
import ProductViewer from '@/components/productViewer'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ProductViewer />
    </main>
  )
}

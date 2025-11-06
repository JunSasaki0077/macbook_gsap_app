import Hero from '@/components/hero'
import Navbar from '@/components/navbar'
import ProductViewer from '@/components/productViewer'
import Image from 'next/image'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ProductViewer />
    </main>
  )
}

'use client'

import Image from 'next/image'
import TitleImage from '@/public/title.png'
import { useEffect, useRef } from 'react'

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = 2.0
  }, [])

  return (
    <section id="hero">
      <div>
        <h1>MacBook Pro</h1>
        <Image src={TitleImage} alt="MacBook Title" />
      </div>
      <video ref={videoRef} src="/videos/hero.mp4" autoPlay muted playsInline />
      <button>Buy</button>
      <p>From $1599 or $133/mo for 12 months</p>
    </section>
  )
}
export default Hero

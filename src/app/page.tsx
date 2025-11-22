import Navigation from '@/components/sections/home/Navigation'
import Hero from '@/components/sections/home/Hero'

export default function HomePage() {
  return (
    <>
      <section id="navigation">
        <Navigation />
      </section>
      <section id="hero">
        <Hero />
      </section>
    </>
  )
}
import Header from "@/components/header"
import Hero from "@/components/hero"
import TrustedBy from "@/components/trusted-by"
import Results from "@/components/results"
import Process from "@/components/process"
import Testimonials from "@/components/testimonials"
import Pricing from "@/components/pricing"
import About from "@/components/about"
import FinalCTA from "@/components/final-cta"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <TrustedBy />
      <Results />
      <Process />
      <Testimonials />
      <Pricing />
      <About />
      <FinalCTA />
      <Footer />
    </main>
  )
}

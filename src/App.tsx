import { Hero } from "@/components/Hero"
import { About } from "@/components/About"
import { HowIWork } from "@/components/HowIWork"
import { Experience } from "@/components/Experience"
import { Projects } from "@/components/Projects"
import { Contact } from "@/components/Contact"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <HowIWork />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App

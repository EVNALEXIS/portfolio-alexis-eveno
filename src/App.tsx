import { Hero } from "@/components/Hero"
import { About } from "@/components/About"
import { HowIWork } from "@/components/HowIWork"
import { Experience } from "@/components/Experience"
import { Projects } from "@/components/Projects"
import { Contact } from "@/components/Contact"
import { Header } from "@/components/Header"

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
      <footer className="mx-auto flex max-w-5xl items-center justify-between border-t px-6 py-8 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Alexis Eveno</p>
        <a href="#hero" className="font-medium text-foreground hover:text-highlight">
          Back to top ↑
        </a>
      </footer>
    </>
  )
}

export default App

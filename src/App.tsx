import Hero from "./blocks/Hero"
import Services from "./blocks/Services"
import About from "./blocks/About"
import Works from "./blocks/Works"
import Projects from "./blocks/Projects"
import Video from "./blocks/Video"
import Subscribe from "./blocks/Subscribe"
import Footer from "./components/Footer"

function App() {
  return (
    <>
      <Hero />
      <main>
        <Services />
        <About />
        <Works />
        <Projects />
        <Video />
        <Subscribe />
      </main>
      <Footer />
    </>
  )
}

export default App

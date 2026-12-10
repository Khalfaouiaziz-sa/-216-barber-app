import './App.css'
import Navbar from './components/navbar/NavBar'
import HeroSection from './components/herosection/HeroSection'
import About from './components/about/About'
import Services from './components/service/Services'
import Gallery from './components/gallery/Gallery'
import Contact from './components/contact/Contact'
import Footer from './components/footer/Footer'

function App() {

  return (
    <>
      <Navbar/>

      <main id='main-content' >
      <HeroSection/>
      <About/>
      <Services/>
      <Gallery/>
      <Contact/>
      </main>

      <Footer/>
    </>
  )
}

export default App

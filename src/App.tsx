import './App.css'
import Navbar from './components/Navbar'
import NewsLetter from './components/NewsLetter'
import Hero from './components/Hero'
import FeaturesSection from './components/FeaturesSection'
import FAQ from './components/FAQ'
import Footer from './components/Footer'


function App() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <FeaturesSection/>
      <FAQ/>
      <NewsLetter/>
      <Footer/>
      
    </div>
  )
}

export default App

import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Loader from './components/Loader.jsx'
import DepthGauge from './components/DepthGauge.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Equipment from './pages/Equipment.jsx'
import Services from './pages/Services.jsx'
import Contact from './pages/Contact.jsx'

// scroll to top on route change
function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return null
}

// circular clip-path page transition (the v6 signature, in React)
const pageVariants = {
  initial: { clipPath: 'circle(0% at 50% 40%)', opacity: 0.6 },
  enter:   { clipPath: 'circle(140% at 50% 40%)', opacity: 1,
             transition: { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] } },
  exit:    { opacity: 0, transition: { duration: 0.25 } },
}

export default function App() {
  const [ready, setReady] = useState(false)
  const location = useLocation()

  return (
    <>
      <Loader onDone={() => setReady(true)} />
      <Navbar />
      <DepthGauge />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          variants={pageVariants}
          initial="initial"
          animate="enter"
          exit="exit"
          style={{ willChange: 'clip-path' }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/equipment" element={<Equipment />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <ScrollTop />
    </>
  )
}

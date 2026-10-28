import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import PageLoader from './components/PageLoader.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import BackToTop from './components/BackToTop.jsx'
import Home from './pages/Home.jsx'
import './pages/Home.css'
import './pages/Pages.css'
import './pages/About.css'
import './pages/Impact.css'
import './pages/Recognition.css'
import './pages/Forms.css'

const About = lazy(() => import('./pages/About.jsx'))
const Initiatives = lazy(() => import('./pages/Initiatives.jsx'))
const Impact = lazy(() => import('./pages/Impact.jsx'))
const Recognition = lazy(() => import('./pages/Recognition.jsx'))
const Volunteer = lazy(() => import('./pages/Volunteer.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

function App() {
  const { pathname } = useLocation()

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <ErrorBoundary key={pathname}>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/initiatives" element={<Initiatives />} />
              <Route path="/impact" element={<Impact />} />
              <Route path="/recognition" element={<Recognition />} />
              <Route path="/volunteer" element={<Volunteer />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

export default App

import { HashRouter, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { Navbar } from './features/Navbar'
import { ScrollProgress } from './features/ScrollProgress'
import { BackToTop } from './features/BackToTop'
import { Footer } from './sections/Footer'
import { HomePage } from './pages/HomePage'
import { ProjectPage } from './pages/ProjectPage'
import { NotFound } from './pages/NotFound'

/* HashRouter keeps page addresses after a "#" (e.g. /#/projects/insurance-premium-prediction).
   GitHub Pages only serves real files, and the hash means every address still loads index.html,
   so project pages work on GitHub Pages, in Docker and when refreshed. */
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <a href="#main" className="skip-link" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>Skip to content</a>
        <ScrollProgress />
        <Navbar />
        <main id="main" tabIndex={-1} className="outline-none">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects/:slug" element={<ProjectPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <BackToTop />
      </HashRouter>
    </MotionConfig>
  )
}

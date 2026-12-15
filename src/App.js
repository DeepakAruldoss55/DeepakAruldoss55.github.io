import React, { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Resume from './components/Resume';
import Certification from './components/Certification';
import Platforms from './components/Platforms';
import Footer from './components/Footer';
import Gotop from './components/Gotop';
import Projects from './components/Projects';
import DeepShop from './components/DeepShop';
import TheHaunted from './components/TheHaunted';
import Blog from './components/Blog';
import Chatbot from './components/Chatbot';
import InteractiveBackground from './components/InteractiveBackground';
import ExplorerHUD from './components/ui/ExplorerHUD';
import { PerformanceProvider, usePerformance } from './context/PerformanceContext';
import { EngagementProvider } from './context/EngagementContext';

import './App.css';

const Scene3D = lazy(() => import('./components/three/Scene3D'));

// Global Scroll to Hash Handler
const ScrollToHash = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return null;
};

const BackgroundLayer = () => {
  const { is3DEnabled } = usePerformance();

  if (is3DEnabled) {
    return (
      <Suspense fallback={null}>
        <Scene3D />
      </Suspense>
    );
  }
  return <InteractiveBackground />;
};

function App() {
  return (
    <PerformanceProvider>
      <EngagementProvider>
        <Router>
          <ScrollToHash />
          <div className="App">
            {/* Global Aurora Background */}
            <div className="aurora-bg">
              <div className="blob blob-1"></div>
              <div className="blob blob-2"></div>
              <div className="blob blob-3"></div>
              <div className="noise-overlay"></div>
            </div>

            {/* Persistent 3D WebGL Scene (or Lightweight 2D Canvas Fallback in Lite Mode) */}
            <BackgroundLayer />

            <Navbar />
            <Routes>
              <Route path="/" element={<>
                <Hero />
                <About />
                <Skills />
                <Resume />
                <Certification />
                <Platforms />
              </>} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/the-haunted" element={<TheHaunted />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/deep-shop" element={<DeepShop />} />
              <Route path="/deepshop" element={<DeepShop />} />
            </Routes>
            <Footer />
            <Gotop />
            <Chatbot />
            <ExplorerHUD />
          </div>
        </Router>
      </EngagementProvider>
    </PerformanceProvider>
  );
}

export default App;

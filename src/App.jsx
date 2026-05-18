import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CursorGlow from './components/CursorGlow';
import AnimatedParticles from './components/AnimatedParticles';
import ProjectDetails from './pages/ProjectDetails';
import { useEffect } from 'react';

function App() {
  return (
    <Router>
      <CursorGlow />
      <AnimatedParticles />
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/" element={
            <main>
              <Hero />
              <About />
              <Projects />
              <Skills />
              <Contact />
            </main>
          } />
          <Route path="/project/:id" element={<ProjectDetails />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

import React from "react";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      
      <footer style={{ 
        background: 'rgba(10, 14, 39, 0.8)',
        backdropFilter: 'blur(10px)',
        padding: '40px 20px', 
        textAlign: 'center',
        borderTop: '2px solid var(--neon-cyan)',
        boxShadow: '0 -5px 20px rgba(0, 245, 255, 0.1)'
      }}>
        <p style={{ 
          fontFamily: 'Orbitron, sans-serif',
          color: 'var(--text-secondary)', 
          fontSize: '0.9rem',
          textTransform: 'uppercase',
          letterSpacing: '0.1em'
        }}>
          <span style={{ color: 'var(--neon-cyan)' }}>©</span> 2025 Prasanna S A <span style={{ color: 'var(--neon-pink)' }}>||</span> Built with <span style={{ color: 'var(--neon-purple)' }}>React & FastAPI</span>
        </p>
      </footer>
    </div>
  );
}

export default App;

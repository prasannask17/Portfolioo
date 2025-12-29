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
        background: 'var(--bg-page)', 
        padding: '40px 20px', 
        textAlign: 'center',
        borderTop: '1px solid var(--border-light)'
      }}>
        <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
          © 2025 Prasanna S A. Built with React & FastAPI.
        </p>
      </footer>
    </div>
  );
}

export default App;

import { useState } from 'react';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import CTAPopup from './components/CTAPopup';
import ctaImage from './cta_discord.png'; // Corrected path to src/cta_discord.jpg

function App() {
  const [showCTAPopup, setShowCTAPopup] = useState(false);

  const handleOpenCTAPopup = () => {
    setShowCTAPopup(true);
  };

  const handleCloseCTAPopup = () => {
    setShowCTAPopup(false);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Hero />
      <Skills />
      <Projects />
      <Timeline />
      <Contact />

      {/* Button to open the CTA popup */}
      <button
        onClick={handleOpenCTAPopup}
        style={{
          position: 'fixed',
          bottom: '20px', // Adjusted position to be at the bottom
          right: '20px',
          backgroundColor: '#007bff',
          color: 'white',
          padding: '15px 20px',
          borderRadius: '50px',
          border: 'none',
          cursor: 'pointer',
          fontSize: '1rem',
          fontWeight: 'bold',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
          zIndex: 999,
          transition: 'background-color 0.3s ease',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#0056b3')}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#007bff')}
      >
        Abrir Oferta Especial
      </button>

      {/* CTA Popup component */}
      <CTAPopup
        isOpen={showCTAPopup}
        onClose={handleCloseCTAPopup}
        ctaUrl="https://jcm-tecnologia.vercel.app"
        message="Para novidades e suporte!"
        cardBackgroundImage={ctaImage} // Pass the image as background
      />

      <footer className="py-8 px-4 bg-gray-900 border-t border-gray-800">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            Site criado por Julio Cesar Campos Machado
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Like Look Solutions — Soluções e Consultoria de TI, desde 1994
          </p>
          <p className="text-gray-500 text-sm mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1">
            <a href="mailto:juliocamposmachado@gmail.com" className="text-blue-400 hover:text-blue-300">
              juliocamposmachado@gmail.com
            </a>
            <a href="https://www.linkedin.com/in/juliocamposmachado" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">
              LinkedIn
            </a>
            <a href="https://wa.me/5511970603441" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">
              WhatsApp da Rádio Tatuapé FM: +55 11 97060-3441
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

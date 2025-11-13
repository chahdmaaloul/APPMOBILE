import { useEffect } from 'react';
import Hero3D from './components/Hero3D';
import About3D from './components/About3D';
import Impact3D from './components/Impact3D';
import Team3D from './components/Team3D';
import CTA3D from './components/CTA3D';
import Footer3D from './components/Footer3D';

function App() {
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const parallaxElements = document.querySelectorAll('.parallax');
      
      parallaxElements.forEach((el) => {
        const speed = el.dataset.speed || 0.5;
        el.style.transform = `translateY(${scrolled * speed}px)`;
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative w-full overflow-x-hidden">
      <section id="hero">
        <Hero3D />
      </section>

      <section id="about">
        <About3D />
      </section>

      <section id="impact">
        <Impact3D />
      </section>

      <section id="team">
        <Team3D />
      </section>

      <section id="cta">
        <CTA3D />
      </section>

      <Footer3D />

      <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-youth-orange via-youth-blue to-youth-green z-50 transform origin-left scale-x-0 transition-transform duration-300" 
           style={{ 
             transform: `scaleX(${Math.min(window.scrollY / (document.documentElement.scrollHeight - window.innerHeight), 1)})` 
           }}
      />
    </div>
  );
}

export default App;

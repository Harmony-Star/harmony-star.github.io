import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Technology from './components/Technology';
import Partners from './components/Partners';
import Contact from './components/Contact';
import Footer from './components/Footer';

/**
 * App 根组件
 * 组合所有页面模块，实现单页滚动展示
 */
function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-harmony-dark">
      <Navbar scrollY={scrollY} />
      <Hero />
      <About />
      <Services />
      <Technology />
      <Partners />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;

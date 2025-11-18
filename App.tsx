
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Fleet from './components/Fleet';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import Contact from './components/Contact';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => (
  <>
    <Hero onNavigate={onNavigate} />
    <About onNavigate={onNavigate} />
    <Services />
    <Fleet />
  </>
);

const App: React.FC = () => {
  const [route, setRoute] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(window.location.pathname);
      window.scrollTo(0, 0);
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const handleNavigate = (path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
      setRoute(path);
      window.scrollTo(0, 0);
    }
  };

  const renderPage = () => {
    switch (route) {
      case '/about':
        return <About onNavigate={handleNavigate} />;
      case '/services':
        return <Services />;
      case '/fleet':
        return <Fleet />;
      case '/testimonials':
        return <Testimonials />;
      case '/contact':
        return <Contact />;
      case '/':
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="bg-brand-black min-h-screen">
      <Navbar onNavigate={handleNavigate} />
      <main>{renderPage()}</main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
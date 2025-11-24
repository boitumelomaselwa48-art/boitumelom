import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { CaseStudyPage } from './components/CaseStudyPage';
import { CaseStudyForge } from './components/CaseStudyForge';
import { CaseStudyTeamConnect } from './components/CaseStudyTeamConnect';
import { CaseStudyQuickBite } from './components/CaseStudyQuickBite';
import { CaseStudyWanderlust } from './components/CaseStudyWanderlust';

type PageType = 'home' | 'case-study-forge' | 'case-study-team-connect' | 'case-study-quickbite' | 'case-study-wanderlust' | 'case-study';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  const handleNavigate = (section: string) => {
    if (section === 'case-study-forge' || section === 'case-study-team-connect' || section === 'case-study-quickbite' || section === 'case-study-wanderlust' || section === 'case-study') {
      setCurrentPage(section as PageType);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (section === 'home') {
      setCurrentPage('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Navigate to section on home page
      if (currentPage !== 'home') {
        setCurrentPage('home');
        // Wait for page to render before scrolling
        setTimeout(() => {
          const element = document.getElementById(section);
          if (element) {
            const offset = 80; // Navbar height
            const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
            window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
          }
        }, 100);
      } else {
        const element = document.getElementById(section);
        if (element) {
          const offset = 80; // Navbar height
          const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
          window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
        }
      }
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'case-study-forge':
        return <CaseStudyForge onNavigateBack={() => handleNavigate('home')} />;
      case 'case-study-team-connect':
        return <CaseStudyTeamConnect onNavigateBack={() => handleNavigate('home')} />;
      case 'case-study-quickbite':
        return <CaseStudyQuickBite onNavigateBack={() => handleNavigate('home')} />;
      case 'case-study-wanderlust':
        return <CaseStudyWanderlust onNavigateBack={() => handleNavigate('home')} />;
      case 'case-study':
        return <CaseStudyPage />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar onNavigate={handleNavigate} currentPage={currentPage === 'home' ? 'home' : 'case-study'} />
      
      <main>
        {renderPage()}
      </main>

      <Footer />
    </div>
  );
}
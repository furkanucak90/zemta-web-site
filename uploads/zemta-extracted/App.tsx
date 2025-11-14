
import React, { useState, useCallback, useEffect } from 'react';
import type { Project, BlogPost } from './types';
import { Page } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/pages/HomePage';
import ServicesPage from './components/pages/ServicesPage';
import ProjectsPage from './components/pages/ProjectsPage';
import AboutPage from './components/pages/AboutPage';
import BlogPage from './components/pages/BlogPage';
import ContactPage from './components/pages/ContactPage';
import FaqPage from './components/pages/FaqPage';
import TestimonialsPage from './components/pages/TestimonialsPage';
import ProjectDetailPage from './components/pages/ProjectDetailPage';
import BlogDetailPage from './components/pages/BlogDetailPage';
import PortfolioMenu from './components/PortfolioMenu';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>(Page.Home);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsInitializing(false), 2000); // Simulate loading
    return () => clearTimeout(timer);
  }, []);

  const navigateTo = useCallback((page: Page) => {
    setActivePage(page);
    setSelectedProject(null);
    setSelectedPost(null);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, []);

  const viewProject = useCallback((project: Project) => {
    setSelectedProject(project);
    window.scrollTo(0, 0);
  }, []);

  const viewPost = useCallback((post: BlogPost) => {
    setSelectedPost(post);
    window.scrollTo(0, 0);
  }, []);

  const goBack = useCallback(() => {
    setSelectedProject(null);
    setSelectedPost(null);
    window.scrollTo(0, 0);
  }, []);
  
  const renderPage = () => {
    if (selectedProject) {
      return <ProjectDetailPage project={selectedProject} onBack={goBack} />;
    }
    if (selectedPost) {
      return <BlogDetailPage post={selectedPost} onBack={goBack} />;
    }

    switch (activePage) {
      case Page.Home:
        return <HomePage navigateTo={navigateTo} viewPost={viewPost} />;
      case Page.Services:
        return <ServicesPage />;
      case Page.Projects:
        return <ProjectsPage onViewProject={viewProject} />;
      case Page.About:
        return <AboutPage />;
      case Page.Blog:
        return <BlogPage onViewPost={viewPost} />;
      case Page.Contact:
        return <ContactPage />;
      case Page.FAQ:
        return <FaqPage />;
      case Page.Testimonials:
        return <TestimonialsPage />;
      default:
        return <HomePage navigateTo={navigateTo} viewPost={viewPost} />;
    }
  };

  if (isInitializing) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white font-serif">
        <svg className="w-24 h-24 text-emerald-500" viewBox="0 0 100 100">
            <path fill="currentColor" d="M 50,5 A 45,45 0 0 1 95,50 L 85,50 A 35,35 0 0 0 50,15 Z" />
            <path fill="currentColor" d="M 50,5 A 45,45 0 0 1 95,50" transform="rotate(90 50 50)" />
            <path fill="currentColor" d="M 50,5 A 45,45 0 0 1 95,50" transform="rotate(180 50 50)" />
            <path fill="currentColor" d="M 50,5 A 45,45 0 0 1 95,50" transform="rotate(270 50 50)" />
            <text x="50" y="55" textAnchor="middle" fontSize="12" fill="#d4d4d8" className="font-sans font-bold">ZEMTA</text>
        </svg>
        <p className="mt-4 text-stone-300 tracking-widest animate-pulse">Yükleniyor...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-stone-200 font-sans">
      <Header onMenuClick={() => setIsMenuOpen(true)} />
      <PortfolioMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} onNavigate={navigateTo} />
      <main className="flex-grow pt-16">
        {renderPage()}
      </main>
      <Footer navigateTo={navigateTo} />
    </div>
  );
};

export default App;

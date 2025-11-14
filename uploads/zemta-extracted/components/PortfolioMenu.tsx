
import React from 'react';
import type { Page as PageType } from '../types';
import { Page } from '../types';
import { PROJECTS } from '../constants';

interface PortfolioMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageType) => void;
}

const menuItems = [
  { label: 'Ana Sayfa', page: Page.Home, image: PROJECTS[0].coverImage },
  { label: 'Hizmetlerimiz', page: Page.Services, image: PROJECTS[1].coverImage },
  { label: 'Projelerimiz', page: Page.Projects, image: PROJECTS[2].coverImage },
  { label: 'Hakkımızda', page: Page.About, image: PROJECTS[3].coverImage },
  { label: 'Blog', page: Page.Blog, image: PROJECTS[4].coverImage },
  { label: 'Referanslar', page: Page.Testimonials, image: PROJECTS[5].coverImage },
  { label: 'SSS', page: Page.FAQ, image: PROJECTS[0].images[0] },
  { label: 'İletişim', page: Page.Contact, image: PROJECTS[3].images[0] },
];

const PortfolioMenu: React.FC<PortfolioMenuProps> = ({ isOpen, onClose, onNavigate }) => {
  return (
    <div
      className={`fixed inset-0 z-50 bg-slate-900/90 backdrop-blur-xl transition-opacity duration-500 ${
        isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="container mx-auto px-4 h-full flex flex-col justify-center items-center">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full text-stone-300 hover:bg-slate-700 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500"
          aria-label="Menüyü kapat"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl">
          {menuItems.map((item, index) => (
            <li
              key={item.page}
              className={`transition-all duration-500 ease-in-out transform ${
                isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.page);
                }}
                className="group block relative rounded-lg overflow-hidden h-32 md:h-48 shadow-lg shadow-black/50"
              >
                <img src={item.image} alt={item.label} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/60 group-hover:bg-emerald-900/70 transition-colors duration-300 flex items-center justify-center">
                  <span className="text-white text-lg md:text-xl font-bold tracking-wider text-center">{item.label}</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PortfolioMenu;

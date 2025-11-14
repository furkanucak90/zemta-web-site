import React from 'react';
import type { Page as PageType } from '../../types';
import type { BlogPost } from '../../types';
import { Page } from '../../types';
import { BLOG_POSTS, TESTIMONIALS } from '../../constants';

interface HomePageProps {
  navigateTo: (page: PageType) => void;
  viewPost: (post: BlogPost) => void;
}

const PageSection: React.FC<{ title: string; children: React.ReactNode; className?: string }> = ({ title, children, className }) => (
    <section className={`py-16 md:py-24 px-4 ${className}`}>
        <div className="container mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-4">{title.split(' ').slice(0, -1).join(' ')} <span className="text-emerald-400">{title.split(' ').slice(-1)}</span></h2>
            <div className="h-1 w-24 bg-emerald-500 mx-auto mb-12"></div>
            {children}
        </div>
    </section>
);

const HomePage: React.FC<HomePageProps> = ({ navigateTo, viewPost }) => {
  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center text-white -mt-16">
        <div className="absolute inset-0 bg-black overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1444930694458-01bab7e186b4?w=1920&h=1080&fit=crop&q=80"
            alt="İnşaat ve peyzaj projesi"
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        <div className="relative z-10 p-4">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-4" style={{textShadow: '0 0 15px rgba(0,255,150,0.5)'}}>
            Toprağa Değer, <br /> Geleceğe Yön Verir
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-stone-300 mb-8">
            Modern mühendislik çözümleri ve estetik peyzaj tasarımlarıyla, yaşam alanlarınıza kalıcı değerler katıyoruz.
          </p>
          <div className="space-x-4">
            <button onClick={() => navigateTo(Page.Projects)} className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105">
              Projelerimiz
            </button>
            <button onClick={() => navigateTo(Page.Contact)} className="bg-transparent border-2 border-white hover:bg-white hover:text-slate-900 text-white font-bold py-3 px-8 rounded-full transition duration-300">
              Bize Ulaşın
            </button>
          </div>
        </div>
      </section>

      {/* Latest Blog Posts Section */}
      <PageSection title="En Yeni Blog Yazılarımız" className="bg-slate-900">
        <div className="grid md:grid-cols-3 gap-8">
          {BLOG_POSTS.slice(0, 3).map((post) => (
            <div key={post.id} className="bg-slate-800 rounded-lg overflow-hidden shadow-lg transform hover:-translate-y-2 transition-transform duration-300 cursor-pointer" onClick={() => viewPost(post)}>
              <img src={post.imageUrl} alt={post.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <p className="text-sm text-emerald-400 mb-2">{post.category}</p>
                <h3 className="text-xl font-bold text-white mb-2">{post.title}</h3>
                <p className="text-stone-400 text-sm mb-4">{post.excerpt}</p>
                <span className="text-emerald-500 hover:text-emerald-400 font-semibold">Devamını Oku &rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </PageSection>

      {/* Testimonials Section */}
      <PageSection title="Müşterilerimiz Ne Diyor?" className="bg-slate-950">
          <div className="max-w-3xl mx-auto">
              <div className="bg-slate-800/50 p-8 rounded-xl shadow-2xl border border-slate-700">
                  <svg className="w-12 h-12 text-emerald-500 mb-4" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
                      <path d="M9.33 2C5.33 2 2 5.33 2 9.33c0 2.95 1.8 5.5 4.33 6.65.2.13.33.3.33.5v1.85c0 .32-.23.6-.53.66a8.01 8.01 0 01-1.4-.15C2.43 18.2 1 15.43 1 12.33 1 6.67 5.67 2 11.33 2c3.08 0 5.8 1.4 7.4 3.53C17.5 7.12 16.48 9.33 14.33 9.33c-2.43 0-4.3-1.9-5-4.33A9.23 9.23 0 019.33 2zm14 0c-4 0-7.33 3.33-7.33 7.33 0 2.95 1.8 5.5 4.33 6.65.2.13.33.3.33.5v1.85c0 .32-.23.6-.53.66a8.01 8.01 0 01-1.4-.15c-2.3-0.63-3.7-3.4-3.7-6.5C11 6.67 15.67 2 21.33 2c3.08 0 5.8 1.4 7.4 3.53C27.5 7.12 26.48 9.33 24.33 9.33c-2.43 0-4.3-1.9-5-4.33A9.23 9.23 0 0123.33 2z"></path>
                  </svg>
                  <p className="text-lg italic text-stone-300 mb-6">"{TESTIMONIALS[0].quote}"</p>
                  <div className="text-right">
                      <p className="font-bold text-white">{TESTIMONIALS[0].author}</p>
                      <p className="text-sm text-stone-400">{TESTIMONIALS[0].company}</p>
                  </div>
              </div>
          </div>
      </PageSection>
    </div>
  );
};

export default HomePage;
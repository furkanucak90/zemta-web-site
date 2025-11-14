import React, { useState } from 'react';
import type { BlogPost } from '../../types';
import { BLOG_POSTS } from '../../constants';

interface BlogPageProps {
  onViewPost: (post: BlogPost) => void;
}

const categories = ['Tümü', ...Array.from(new Set(BLOG_POSTS.map(p => p.category)))];

const BlogPage: React.FC<BlogPageProps> = ({ onViewPost }) => {
  const [activeCategory, setActiveCategory] = useState('Tümü');

  const filteredPosts = activeCategory === 'Tümü'
    ? BLOG_POSTS
    : BLOG_POSTS.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen animate-fadeIn">
      <div className="relative h-80 flex items-center justify-center text-center text-white bg-black">
        <img
          src="https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=1920&h=1080&fit=crop&q=80"
          alt="Blog"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 p-4">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Blog</h1>
          <p className="mt-2 text-lg text-stone-300">Sektörel Bilgiler ve Proje Hikayeleri</p>
        </div>
      </div>

      <div className="bg-slate-900 py-16 px-4">
        <div className="container mx-auto">
          <div className="flex justify-center flex-wrap gap-2 mb-12">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-300 ${
                  activeCategory === category
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-800 text-stone-300 hover:bg-slate-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map(post => (
               <div key={post.id} className="bg-slate-800 rounded-lg overflow-hidden shadow-lg transform hover:-translate-y-2 transition-transform duration-300 flex flex-col cursor-pointer" onClick={() => onViewPost(post)}>
                <img src={post.imageUrl} alt={post.title} className="w-full h-48 object-cover" />
                <div className="p-6 flex flex-col flex-grow">
                  <p className="text-sm text-emerald-400 mb-2">{post.category}</p>
                  <h3 className="text-xl font-bold text-white mb-2 flex-grow">{post.title}</h3>
                  <p className="text-stone-400 text-sm mb-4">{post.excerpt}</p>
                  <div className="mt-auto pt-4 border-t border-slate-700">
                    <p className="text-xs text-stone-500">{post.author} - {post.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
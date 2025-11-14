import React, { useState } from 'react';
import type { Project } from '../../types';
import { PROJECTS } from '../../constants';

interface ProjectsPageProps {
  onViewProject: (project: Project) => void;
}

const categories = ['Tümü', ...Array.from(new Set(PROJECTS.map(p => p.category)))];

const ProjectsPage: React.FC<ProjectsPageProps> = ({ onViewProject }) => {
  const [activeCategory, setActiveCategory] = useState('Tümü');

  const filteredProjects = activeCategory === 'Tümü'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen animate-fadeIn">
      <div className="relative h-80 flex items-center justify-center text-center text-white bg-black">
        <img
          src="https://images.unsplash.com/photo-1581092448348-1ce113115a3a?w=1920&h=1080&fit=crop&q=80"
          alt="Projelerimiz"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 p-4">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Projelerimiz</h1>
          <p className="mt-2 text-lg text-stone-300">Tamamlanan İşlerimiz, Gururumuz</p>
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
            {filteredProjects.map(project => (
              <div
                key={project.id}
                onClick={() => onViewProject(project)}
                className="group relative block rounded-lg overflow-hidden shadow-lg shadow-black/50 cursor-pointer"
              >
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6 text-white">
                  <span className="text-sm font-semibold bg-emerald-600 px-2 py-1 rounded">{project.category}</span>
                  <h3 className="text-2xl font-bold mt-2">{project.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
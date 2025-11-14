
import React from 'react';
import type { Project } from '../../types';

interface ProjectDetailPageProps {
  project: Project;
  onBack: () => void;
}

const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ project, onBack }) => {
  return (
    <div className="animate-fadeIn">
      <div className="relative h-[50vh] flex items-end text-white bg-black">
        <img
          src={project.coverImage}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10 p-8 container mx-auto">
          <span className="text-sm font-semibold bg-emerald-600 px-3 py-1 rounded-full">{project.category}</span>
          <h1 className="mt-4 text-4xl md:text-6xl font-extrabold tracking-tight">{project.title}</h1>
        </div>
      </div>
      
      <div className="bg-slate-900 py-16">
        <div className="container mx-auto px-4">
          <button
            onClick={onBack}
            className="mb-8 flex items-center text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Tüm Projelere Geri Dön
          </button>

          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-4">Proje Detayları</h2>
            <p className="text-stone-300 leading-relaxed">{project.description}</p>
          </div>

          <div className="mt-16">
            <h2 className="text-3xl font-bold text-center text-white mb-12">Proje Galerisi</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.images.map((image, index) => (
                <div key={index} className="rounded-lg overflow-hidden shadow-lg">
                  <img src={image} alt={`${project.title} - ${index + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailPage;

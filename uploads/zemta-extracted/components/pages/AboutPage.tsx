import React from 'react';
import { TIMELINE_EVENTS } from '../../constants';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen animate-fadeIn">
      <div className="relative h-80 flex items-center justify-center text-center text-white bg-black">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=1080&fit=crop&q=80"
          alt="Hakkımızda"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 p-4">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Hakkımızda</h1>
          <p className="mt-2 text-lg text-stone-300">Köklerimiz ve Gelecek Vizyonumuz</p>
        </div>
      </div>

      <div className="bg-slate-900 py-16 px-4">
        <div className="container mx-auto">
          {/* Timeline Section */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-white mb-12">Zemta'nın Yolculuğu</h2>
            <div className="relative border-l-2 border-slate-700 ml-4">
              {TIMELINE_EVENTS.map((event, index) => (
                <div key={index} className="mb-12 ml-8 relative">
                  <div className="absolute -left-[42px] top-1.5 w-4 h-4 bg-emerald-500 rounded-full border-4 border-slate-900"></div>
                  <p className="text-emerald-400 font-semibold">{event.year}</p>
                  <h3 className="text-xl font-bold text-white mt-1">{event.title}</h3>
                  <p className="text-stone-400 mt-2">{event.description}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Leadership Section */}
          <div className="mt-24 max-w-lg mx-auto">
             <h2 className="text-3xl font-bold text-center text-white mb-12">Liderlik</h2>
             <div className="bg-slate-800 rounded-lg p-8 text-center shadow-lg border border-slate-700">
                <img src="https://images.unsplash.com/photo-1557862921-37829c790f19?w=200&h=200&fit=crop&q=80" alt="Furkan Uçak" className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-emerald-500 object-cover" />
                <h3 className="text-2xl font-bold text-white">Furkan Uçak</h3>
                <p className="text-emerald-400">Firma Sahibi</p>
                <p className="text-stone-300 mt-4 italic">"Mükemmelliğe olan tutkumuz ve toprağa olan saygımızla, her projede en iyisini hedefler, geleceğe kalıcı izler bırakırız."</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
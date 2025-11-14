import React, { useState } from 'react';
import { SERVICES } from '../../constants';

const ServicesPage: React.FC = () => {
  const [openServiceId, setOpenServiceId] = useState<string | null>(SERVICES[0].id);

  const toggleService = (id: string) => {
    setOpenServiceId(openServiceId === id ? null : id);
  };

  return (
    <div className="min-h-screen animate-fadeIn">
      <div className="relative h-80 flex items-center justify-center text-center text-white bg-black">
        <img
          src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1920&h=1080&fit=crop&q=80"
          alt="Hizmetlerimiz"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 p-4">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Hizmetlerimiz</h1>
          <p className="mt-2 text-lg text-stone-300">Profesyonel Çözümler, Kalıcı Değerler</p>
        </div>
      </div>

      <div className="bg-slate-900 py-16">
        <div className="container mx-auto px-4">
          {SERVICES.map((service) => (
            <div key={service.id} className="mb-4 border border-slate-700 rounded-lg overflow-hidden">
              <button
                onClick={() => toggleService(service.id)}
                className="w-full flex justify-between items-center p-6 bg-slate-800 hover:bg-slate-700 transition-colors"
              >
                <h2 className="text-2xl font-bold text-white">{service.title}</h2>
                <svg
                  className={`w-6 h-6 text-emerald-400 transform transition-transform duration-300 ${
                    openServiceId === service.id ? 'rotate-180' : 'rotate-0'
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`transition-all duration-500 ease-in-out ${
                  openServiceId === service.id ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                } overflow-hidden`}
              >
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative h-64 md:h-auto">
                    <img src={service.imageUrl} alt={service.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/30"></div>
                  </div>
                  <div className="p-8 bg-slate-800/50">
                    <p className="text-stone-300 mb-6">{service.description}</p>
                    <h4 className="text-lg font-semibold text-emerald-400 mb-3">Faydaları:</h4>
                    <ul className="list-disc list-inside text-stone-300 space-y-2 mb-6">
                      {service.benefits.map((benefit, index) => (
                        <li key={index}>{benefit}</li>
                      ))}
                    </ul>
                    <div className="bg-slate-700/50 p-4 rounded-md">
                        <p className="font-semibold text-white">S.S.S: {service.faq[0].question}</p>
                        <p className="text-stone-400 mt-1">C: {service.faq[0].answer}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
import React from 'react';
import { TESTIMONIALS } from '../../constants';

const TestimonialsPage: React.FC = () => {
  return (
    <div className="min-h-screen animate-fadeIn">
      <div className="relative h-80 flex items-center justify-center text-center text-white bg-black">
        <img
          src="https://images.unsplash.com/photo-1543269865-cbf427effbad?w=1920&h=1080&fit=crop&q=80"
          alt="Referanslar"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 p-4">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Referanslar & Yorumlar</h1>
          <p className="mt-2 text-lg text-stone-300">Müşteri Memnuniyeti Önceliğimizdir</p>
        </div>
      </div>
      
      <div className="bg-slate-900 py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <div key={testimonial.id} className="bg-slate-800 p-8 rounded-lg shadow-lg border-l-4 border-emerald-500">
                 <svg className="w-10 h-10 text-emerald-500 mb-4" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
                      <path d="M9.33 2C5.33 2 2 5.33 2 9.33c0 2.95 1.8 5.5 4.33 6.65.2.13.33.3.33.5v1.85c0 .32-.23.6-.53.66a8.01 8.01 0 01-1.4-.15C2.43 18.2 1 15.43 1 12.33 1 6.67 5.67 2 11.33 2c3.08 0 5.8 1.4 7.4 3.53C17.5 7.12 16.48 9.33 14.33 9.33c-2.43 0-4.3-1.9-5-4.33A9.23 9.23 0 019.33 2zm14 0c-4 0-7.33 3.33-7.33 7.33 0 2.95 1.8 5.5 4.33 6.65.2.13.33.3.33.5v1.85c0 .32-.23.6-.53.66a8.01 8.01 0 01-1.4-.15c-2.3-0.63-3.7-3.4-3.7-6.5C11 6.67 15.67 2 21.33 2c3.08 0 5.8 1.4 7.4 3.53C27.5 7.12 26.48 9.33 24.33 9.33c-2.43 0-4.3-1.9-5-4.33A9.23 9.23 0 0123.33 2z"></path>
                  </svg>
                <p className="text-stone-300 italic mb-6">"{testimonial.quote}"</p>
                <div className="text-right">
                  <p className="font-bold text-white">{testimonial.author}</p>
                  <p className="text-sm text-stone-400">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsPage;